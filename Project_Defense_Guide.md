# دليل مناقشة مشروع التخرج (Project Defense Guide)
هذا الملف هو "الغشاشة" (Cheat Sheet) الخاصة بك لمناقشة المشروع، يحتوي على المفاهيم المطلوبة مع شرح سبب الاستخدام، كيفية التنفيذ، ومكانها الدقيق في الكود لتكون جاهزاً للإجابة على أسئلة الدكتور بثقة.

---

## 1. Implementation (APIs)
**ما هي؟** هي واجهة برمجة التطبيقات التي تسمح للخدمات (Microservices) ولواجهة المستخدم (Next.js Frontend) بالتواصل مع بعضها البعض عبر تبادل البيانات بصيغة JSON.

* **استخدمناها ليه؟**
  لأن مشروعنا مبني على معمارية الـ Microservices، ولا يمكن لهذه الخدمات المنفصلة أن تتحدث مع بعضها البعض أو مع الـ Frontend إلا من خلال شبكة (HTTP) باستخدام الـ APIs (RESTful APIs). هذا يضمن فصل الـ Backend عن الـ Frontend تماماً.

* **اتعملت إزاي؟**
  استخدمنا إطار العمل (Spring Boot). قمنا بإنشاء كلاسات تُسمى `Controllers` واستخدمنا Annotations مثل `@RestController`، `@GetMapping`، و `@PostMapping`.
  كل API يمر بثلاث طبقات (Layered Architecture):
  1. `Controller`: لاستقبال الطلب (Request) من المستخدم.
  2. `Service`: لتنفيذ العمليات المنطقية (Business Logic).
  3. `Repository`: لحفظ أو جلب البيانات من قاعدة البيانات (MongoDB).

* **أماكنها فين في الكود؟**
  في أي خدمة (Microservice) داخل مجلد الـ `controller`. أمثلة:
  - `product-service/src/main/java/com/ecommerce/productservice/controller/ProductController.java`
  - `order-service/src/main/java/com\ecommerce/orderservice/controller/OrderController.java`

---

## 2. Aspect Oriented Programming (AOP)
**ما هو؟** هو مفهوم برمجي يهدف إلى فصل "الاهتمامات المشتركة" (Cross-cutting concerns) مثل (الحماية Security، الأخطاء، أو التتبع Logging) عن الكود الأساسي (Business logic) لمنع التكرار.

* **استخدمناها ليه؟**
  لتطبيق مبدأ (DRY: Don't Repeat Yourself). بدلاً من كتابة كود التحقق من توكن تسجيل الدخول (JWT) داخل كل API (كل Controller)، قمنا بكتابته مرة واحدة فقط، وجعلنا النظام يعترض الطلبات لفحص التوكن قبل أن تصل للـ Controller.

* **اتعملت إزاي؟**
  استخدمنا خاصية الفلاتر في Spring Security عن طريق إنشاء كلاس `JwtAuthFilter` يمتد من `OncePerRequestFilter`. هذا الفلتر يعمل كـ "مُعترض" (Interceptor) للطلبات (Requests). إذا كان التوكن سليماً يسمح بمرور الطلب، وإذا كان خطأ يرفض الطلب (401 Unauthorized) دون التدخل في الكود الأساسي.

* **أماكنها فين في الكود؟**
  - كود الـ AOP (الفلتر):
    `user-service/src/main/java/com/ecommerce/userservice/security/JwtAuthFilter.java`
  - إعدادات تفعيل الفلتر:
    `user-service/src/main/java/com/ecommerce/userservice/security/SecurityConfig.java`

---

## 3. Docker
**ما هو؟** تقنية تقوم بتغليف (Containerization) التطبيق مع كل الاعتمادات (Dependencies) الخاصة به ليعمل كـ "حاوية" منعزلة.

* **استخدمناها ليه؟**
  1. لحل مشكلة "الكود شغال عندي ومش شغال عندك" (Consistency).
  2. لتشغيل 6 خدمات (Microservices) بالإضافة إلى قاعدة البيانات (MongoDB) بأمر واحد فقط، بدلاً من تشغيل كل مشروع برمجياً بشكل يدوي.
  3. لجعل المشروع Cloud-Native، أي جاهز للرفع على أي سيرفر أو سحابة (مثل AWS) بسهولة شديدة.

* **اتعملت إزاي؟**
  قمنا بكتابة ملف `docker-compose.yml`. هذا الملف هو "المايسترو" الذي يقوم بتعريف وتحميل صور (Images) جميع الخدمات، ويربطها بشبكة داخلية واحدة (Network) لكي تستطيع الخدمات التحدث مع بعضها البعض.

* **مكانها فين في الكود؟**
  في المسار الرئيسي للمشروع (بجانب مجلدات الخدمات):
  - `docker-compose.yml`

---

## 4. Design Patterns (أنماط التصميم)
**ما هي؟** هي حلول قياسية جاهزة ومجربة لمشاكل برمجية ومعمارية متكررة. 

* **استخدمناها ليه؟**
  لكتابة كود نظيف (Clean Code)، ولتنظيم المعمارية الخاصة بالـ Microservices بشكل احترافي يسهل صيانته وتطويره لاحقاً.

* **اتعملت إزاي وأماكنها فين؟**
  مشروعنا غني جداً بالـ Design Patterns، وهذه أهمها:

  1. **API Gateway Pattern**
     - **الفكرة:** عمل بوابة دخول واحدة لكل الطلبات (بدلاً من أن يحفظ الـ Frontend روابط 5 سيرفرات مختلفة).
     - **المكان:** مجلد `api-gateway` بأكمله هو تطبيق لهذا النمط.

  2. **Service Registry (Discovery) Pattern**
     - **الفكرة:** إنشاء "دليل هواتف" للخدمات. بدلاً من كتابة الـ IP الخاص بكل خدمة بشكل ثابت (Hardcoding)، تقوم الخدمات بتسجيل نفسها هنا.
     - **المكان:** مجلد `eureka-server`.

  3. **Filter / Interceptor Pattern**
     - **الفكرة:** اعتراض الطلبات قبل تنفيذها (وهو النمط المعماري للـ AOP).
     - **المكان:** `JwtAuthFilter.java` داخل الـ `user-service`.

  4. **Dependency Injection (DI) & Singleton Pattern**
     - **الفكرة:** لا نقوم بإنشاء كائنات جديدة بـ (`new Object()`)، بل نترك الـ Spring Boot يديرها كـ Singletons (نسخة واحدة فقط في الميموري) ويحقنها أينما احتجناها عبر الـ Constructors.
     - **المكان:** في أي كلاس عليه `@Service` أو `@RestController` واستخدام `@RequiredArgsConstructor` (مثل حقن الـ `UserRepository` في الخدمات).
