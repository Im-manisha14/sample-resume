document.addEventListener('DOMContentLoaded', function() {
  
  var form = document.getElementById('resume-form');
  
  var fullNameInput = document.getElementById('fullName');
  var dobInput = document.getElementById('dob');
  var emailInput = document.getElementById('email');
  var phoneInput = document.getElementById('phone');
  var addressInput = document.getElementById('address');
  var qualificationInput = document.getElementById('qualification');
  var skillsInput = document.getElementById('skills');
  var experienceInput = document.getElementById('experience');
  var projectsInput = document.getElementById('projects');
  var interestsInput = document.getElementById('interests');
  
  function validateField(field) {
    var value = field.value.trim();
    var errorDiv = document.querySelector('.error[data-for="' + field.id + '"]');
    
    if (value === '') {
      errorDiv.textContent = 'This field is required';
      return false;
    }
    
    if (field.type === 'email') {
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        errorDiv.textContent = 'Please enter a valid email';
        return false;
      }
    }
    
    errorDiv.textContent = '';
    return true;
  }
  
  var allInputs = [fullNameInput, dobInput, emailInput, phoneInput, addressInput, 
                   qualificationInput, skillsInput, experienceInput, projectsInput, interestsInput];
  
  for (var i = 0; i < allInputs.length; i++) {
    allInputs[i].addEventListener('blur', function() {
      validateField(this);
    });
  }
  
  function formatDate(dateString) {
    if (!dateString) return '';
    var date = new Date(dateString);
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear();
  }
  
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    var isValid = true;
    for (var i = 0; i < allInputs.length; i++) {
      if (!validateField(allInputs[i])) {
        isValid = false;
      }
    }
    
    if (!isValid) {
      alert('Please fill in all required fields correctly');
      return;
    }
    
    document.getElementById('r-name').textContent = fullNameInput.value;
    document.getElementById('r-dob').textContent = 'DOB: ' + formatDate(dobInput.value);
    document.getElementById('r-email').textContent = emailInput.value;
    document.getElementById('r-phone').textContent = phoneInput.value;
    document.getElementById('r-address').textContent = addressInput.value;
    document.getElementById('r-qualification').textContent = qualificationInput.value;
    document.getElementById('r-skills').textContent = skillsInput.value;
    document.getElementById('r-experience').textContent = experienceInput.value;
    document.getElementById('r-projects').textContent = projectsInput.value;
    document.getElementById('r-interests').textContent = interestsInput.value;
    
    window.print();
  });
  
  form.addEventListener('reset', function() {
    var allErrors = document.querySelectorAll('.error');
    for (var i = 0; i < allErrors.length; i++) {
      allErrors[i].textContent = '';
    }
  });
  
});
