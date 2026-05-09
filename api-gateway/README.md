# API Gateway - E-Commerce

## الوصف
البوابة الرئيسية للمشروع. تستقبل جميع الطلبات من الـ Frontend وتوجهها للخدمة المناسبة.

## البورت
يعمل على البورت: **8080**

## جدول التوجيه (Routes)

| المسار (Path)        | الخدمة (Service)  | البورت |
|----------------------|-------------------|--------|
| `/api/users/**`      | user-service      | 8081   |
| `/api/products/**`   | product-service   | 8082   |
| `/api/cart/**`       | cart-service      | 8083   |
| `/api/orders/**`     | order-service     | 8084   |

## ملاحظات
- يجب تشغيل **Eureka Server** أولاً على البورت `8761` قبل تشغيل الـ Gateway.
- الـ Gateway مضبوط للسماح بطلبات **CORS** من `http://localhost:3000` (Next.js Frontend).
- يحتوي على **Global Logging Filter** يسجل كل طلب ووقت تنفيذه (مبدأ AOP).

## تشغيل المشروع
```bash
mvn spring-boot:run
```

## واجهة المراقبة
```
http://localhost:8080/actuator/gateway/routes
```
