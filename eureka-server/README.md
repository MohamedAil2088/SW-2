# Eureka Server - E-Commerce Discovery Service

## الوصف
خادم تسجيل الخدمات (Service Registry) للمشروع. جميع المايكروسيرفسز تسجل نفسها هنا عند الإقلاع.

## البورت
يعمل على البورت: **8761**

## تشغيل المشروع
```bash
mvn spring-boot:run
```

## واجهة المراقبة (Eureka Dashboard)
بعد التشغيل افتح الرابط في المتصفح:
```
http://localhost:8761
```
ستظهر لك لوحة تحكم Eureka وتُظهر جميع الخدمات المسجلة.
