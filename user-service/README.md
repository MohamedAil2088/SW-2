# User Service - E-Commerce

## الوصف
المايكروسيرفس المسؤولة عن تسجيل المستخدمين والموظفين والمديرين، بالإضافة لعمليات تسجيل الدخول (Authentication) المستندة إلى `JWT`.

## البورت
يعمل على البورت: **8081**

## قواعد البيانات
يستخدم **MongoDB** متصلة محلياً على المنفذ `27017` ومسماة بـ `ecommerce_users`.

## المتطلبات المغطاة (سبق تحديدها واختبارها)
1. **JWT & Spring Security:** تم تأمين الـ Endpoints بفلاتر (JwtAuthFilter).
2. **Roles:** مدعوم بـ أدوار (Admin, Employee, Customer).
3. **AOP (Aspect-Oriented Programming):** كلاس `LoggingAspect` يراقب وقت تنفيذ الـ Controllers.
4. **Eureka Discovery:** يسجل نفسه تلقائياً في `Eureka Server`.

## تشغيل المشروع
```bash
mvn spring-boot:run
```
