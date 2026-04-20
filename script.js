function selectService(name, price) {
    const paymentSection = document.getElementById('payment-section');
    paymentSection.style.display = 'block'; 
    document.getElementById('selected-service-name').innerHTML = 
        `أنتِ الآن تحجزين خدمة: <b style="color:#0984e3">${name}</b>`;
    const priceElements = document.querySelectorAll('#service-price');
    priceElements.forEach(el => el.innerText = price.toLocaleString());
    window.scrollTo({ 
        top: paymentSection.offsetTop - 20, 
        behavior: 'smooth' 
    });
}
function processPayment() {
    const name = document.getElementById('patient-name').value.trim();
    const phone = document.getElementById('patient-phone').value.trim();
    const serviceName = document.getElementById('selected-service-name').innerText;
    const btn = document.querySelector('.visa');
    if (name === "" || phone === "") {
        alert("يرجى إدخال الاسم ورقم الهاتف لإتمام الحجز");
        return;
    }
    btn.innerText = "جاري معالجة طلبك...";
    btn.disabled = true;
    setTimeout(() => {
        const successMessage = `
            <div id="success-overlay" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); display:flex; justify-content:center; align-items:center; z-index:9999; backdrop-filter: blur(8px);">
                <div class="success-card" style="text-align:center; animation: slideUp 0.5s ease; background: white; padding: 40px; border-radius: 30px; max-width: 500px; font-family: 'Cairo', sans-serif;">
                    <h2 style="color:#0984e3;">تم الحجز بنجاح!</h2>
                    <p style="color:#2d3436; margin-top:10px;">أهلاً بك، سيتم التواصل مع <b>${name}</b></p>
                    
                    <div style="background:#f0f7ff; padding:20px; border-radius:15px; text-align:right; margin:20px 0; border-right: 5px solid #0984e3;">
                        <p><b>الخدمة:</b> ${serviceName.split(':')[1]}</p>
                        <p><b>رقم التواصل:</b> ${phone}</p>
                        <p><b>الموقع:</b> حي المطار - الخرطوم</p>
                        <p style="color:#0984e3; font-weight:bold;">ملاحظة: سنتصل بك لتحديد الساعة المناسبة.</p>
                    </div>
                    
                    <button onclick="location.reload()" style="margin-top:20px; width:100%; padding:15px; background:#0984e3; color:white; border:none; border-radius:10px; cursor:pointer; font-weight:bold;">العودة للرئيسية</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', successMessage);
    }, 1500);
}
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('patient-phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
         }); }
});