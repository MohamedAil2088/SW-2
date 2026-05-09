package com.ecommerce.productservice.service;

import com.ecommerce.productservice.model.Product;
import com.ecommerce.productservice.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getProductById(String id) {
        return productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
    }

    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategory(category);
    }

    public Product createProduct(Product product) {
        product.setCreatedAt(LocalDateTime.now());
        return productRepository.save(product);
    }

    public Product updateProduct(String id, Product incomingDetails) {
        Product existingProduct = getProductById(id);
        existingProduct.setTitle(incomingDetails.getTitle());
        existingProduct.setDescription(incomingDetails.getDescription());
        existingProduct.setPrice(incomingDetails.getPrice());
        existingProduct.setStock(incomingDetails.getStock());
        existingProduct.setCategory(incomingDetails.getCategory());
        existingProduct.setImageUrl(incomingDetails.getImageUrl());
        return productRepository.save(existingProduct);
    }

    public void deleteProduct(String id) {
        productRepository.deleteById(id);
    }

    
    public void reduceStock(String id, int quantity) {
        Product product = getProductById(id);
        if (product.getStock() < quantity) {
            throw new RuntimeException("Insufficient stock for product " + product.getTitle());
        }
        product.setStock(product.getStock() - quantity);
        productRepository.save(product);
    }
}
