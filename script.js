(function () {
  var form = document.getElementById("order-form");
  if (!form) { return; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.namedItem("name");
    var phone = form.elements.namedItem("phone");
    var city = form.elements.namedItem("city");
    var msg = document.getElementById("form-msg");
    if (!name.value.trim() || !phone.value.trim() || !city.value.trim()) {
      msg.textContent = "عمّر الاسم، التيليفون والمدينة باش نأكدو الطلب.";
      return;
    }
    msg.textContent = "هاد الصفحة preview: الطلب ما تصيفطش. غادي نربطو الفورم بقاعدة البيانات فمرحلة قادمة.";
  });
})();