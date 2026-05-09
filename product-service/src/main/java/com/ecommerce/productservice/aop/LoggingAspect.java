package com.ecommerce.productservice.aop;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;


@Aspect
@Component
public class LoggingAspect {

    private static final Logger logger = LoggerFactory.getLogger(LoggingAspect.class);

    @Around("execution(* com.ecommerce.productservice.controller..*(..))")
    public Object logExecutionTime(ProceedingJoinPoint joinPoint) throws Throwable {
        long start = System.currentTimeMillis();
        
        String methodName = joinPoint.getSignature().getDeclaringTypeName() + "." + joinPoint.getSignature().getName();
        logger.info("Product Service AOP Log: Starting execution -> {}", methodName);

        Object proceed;
        try {
            proceed = joinPoint.proceed();
        } catch (Exception e) {
            logger.error("Product Service AOP Log: Error detected in -> {} | Error: {}", methodName, e.getMessage());
            throw e;
        }

        long executionTime = System.currentTimeMillis() - start;
        logger.info("Product Service AOP Log: Execution completed -> {} |Time: {} ms", methodName, executionTime);

        return proceed;
    }
}
