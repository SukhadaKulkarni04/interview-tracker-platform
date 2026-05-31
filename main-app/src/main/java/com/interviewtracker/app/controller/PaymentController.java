package com.interviewtracker.app.controller;

import com.interviewtracker.app.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/create-order")
    public ResponseEntity<Map<String, Object>> createOrder(@AuthenticationPrincipal UserDetails userDetails,
                                                            @RequestParam String planType) throws Exception {
        return ResponseEntity.ok(paymentService.createOrder(userDetails.getUsername(), planType));
    }

    // Razorpay calls this endpoint after payment — no JWT, so it's permitted in SecurityConfig
    @PostMapping("/webhook")
    public ResponseEntity<String> webhook(@RequestBody Map<String, String> payload) {
        String orderId = payload.get("razorpay_order_id");
        String paymentId = payload.get("razorpay_payment_id");
        String signature = payload.get("razorpay_signature");
        paymentService.handleWebhook(orderId, paymentId, signature);
        return ResponseEntity.ok("Payment verified");
    }

    @GetMapping("/status")
    public ResponseEntity<Map<String, Boolean>> status(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(Map.of("isPremium", paymentService.isPremium(userDetails.getUsername())));
    }
}
