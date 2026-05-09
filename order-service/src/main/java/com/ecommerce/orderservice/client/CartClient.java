package com.ecommerce.orderservice.client;

import com.ecommerce.orderservice.dto.CartDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;


@FeignClient(name = "cart-service")
public interface CartClient {
    
    @GetMapping("/api/cart/{userId}")
    CartDto getCart(@PathVariable("userId") String userId);

    @DeleteMapping("/api/cart/{userId}/clear")
    void clearCart(@PathVariable("userId") String userId);
}
