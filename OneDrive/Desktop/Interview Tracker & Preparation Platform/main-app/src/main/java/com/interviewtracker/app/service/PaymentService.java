package com.interviewtracker.app.service;

import com.interviewtracker.app.entity.Subscription;
import com.interviewtracker.app.entity.Subscription.PlanType;
import com.interviewtracker.app.entity.Subscription.Status;
import com.interviewtracker.app.entity.User;
import com.interviewtracker.app.repository.SubscriptionRepository;
import com.interviewtracker.app.repository.UserRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.HexFormat;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final UserRepository userRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final RestTemplate restTemplate;

    @Value("${razorpay.key.id}")
    private String razorpayKeyId;

    @Value("${razorpay.key.secret}")
    private String razorpaySecret;

    @Value("${notification.service.url}")
    private String notificationServiceUrl;

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public Map<String, Object> createOrder(String email, String planType) throws Exception {
        User user = getUser(email);
        PlanType plan = PlanType.valueOf(planType.toUpperCase());

        // Amount in paise (1 INR = 100 paise)
        int amountPaise = plan == PlanType.MONTHLY ? 19900 : 99900; // ₹199 or ₹999

        RazorpayClient client = new RazorpayClient(razorpayKeyId, razorpaySecret);
        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", amountPaise);
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", "receipt_user_" + user.getId());

        Order razorpayOrder = client.orders.create(orderRequest);
        String orderId = razorpayOrder.get("id");

        Subscription subscription = new Subscription();
        subscription.setUser(user);
        subscription.setRazorpayOrderId(orderId);
        subscription.setPlanType(plan);
        subscription.setStatus(Status.CREATED);
        subscriptionRepository.save(subscription);

        Map<String, Object> response = new HashMap<>();
        response.put("orderId", orderId);
        response.put("amount", amountPaise);
        response.put("currency", "INR");
        response.put("keyId", razorpayKeyId);
        return response;
    }

    @Transactional
    public void handleWebhook(String razorpayOrderId, String razorpayPaymentId, String signature) {
        // Verify HMAC SHA256 signature: razorpay_order_id|razorpay_payment_id
        String payload = razorpayOrderId + "|" + razorpayPaymentId;
        if (!verifySignature(payload, signature, razorpaySecret)) {
            throw new RuntimeException("Invalid payment signature");
        }

        Subscription subscription = subscriptionRepository.findByRazorpayOrderId(razorpayOrderId)
                .orElseThrow(() -> new RuntimeException("Subscription not found for order: " + razorpayOrderId));

        subscription.setRazorpayPaymentId(razorpayPaymentId);
        subscription.setStatus(Status.PAID);
        subscription.setStartDate(LocalDateTime.now());

        if (subscription.getPlanType() == PlanType.MONTHLY) {
            subscription.setEndDate(LocalDateTime.now().plusMonths(1));
        }
        // LIFETIME has no end date — stays null

        subscriptionRepository.save(subscription);

        User user = subscription.getUser();
        user.setIsPremium(true);
        userRepository.save(user);

        // Notify notification service about premium activation
        try {
            restTemplate.postForObject(
                    notificationServiceUrl + "/api/notify/premium-activated",
                    new HashMap<>(Map.of("userId", user.getId())),
                    String.class
            );
        } catch (Exception e) {
            log.warn("Notification service unavailable: {}", e.getMessage());
        }
    }

    public boolean isPremium(String email) {
        User user = getUser(email);
        return Boolean.TRUE.equals(user.getIsPremium());
    }

    private boolean verifySignature(String payload, String signature, String secret) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] hash = mac.doFinal(payload.getBytes(StandardCharsets.UTF_8));
            String computed = HexFormat.of().formatHex(hash);
            return computed.equals(signature);
        } catch (Exception e) {
            log.error("Signature verification failed", e);
            return false;
        }
    }
}
