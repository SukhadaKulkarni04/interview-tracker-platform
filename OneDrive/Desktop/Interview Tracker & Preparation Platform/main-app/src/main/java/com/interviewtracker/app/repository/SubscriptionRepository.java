package com.interviewtracker.app.repository;

import com.interviewtracker.app.entity.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {
    Optional<Subscription> findByRazorpayOrderId(String orderId);
    Optional<Subscription> findTopByUserIdOrderByCreatedAtDesc(Long userId);
}
