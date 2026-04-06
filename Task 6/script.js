class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.fields = {
            fullName: {
                element: document.getElementById('fullName'),
                errorElement: document.getElementById('fullNameError'),
                validators: ['required', 'minLength:2', 'maxLength:50', 'name']
            },
            email: {
                element: document.getElementById('email'),
                errorElement: document.getElementById('emailError'),
                validators: ['required', 'email']
            },
            phone: {
                element: document.getElementById('phone'),
                errorElement: document.getElementById('phoneError'),
                validators: ['phone']
            },
            username: {
                element: document.getElementById('username'),
                errorElement: document.getElementById('usernameError'),
                validators: ['required', 'minLength:4', 'maxLength:20', 'alphanumeric']
            },
            password: {
                element: document.getElementById('password'),
                errorElement: document.getElementById('passwordError'),
                validators: ['required', 'minLength:8', 'password']
            },
            confirmPassword: {
                element: document.getElementById('confirmPassword'),
                errorElement: document.getElementById('confirmPasswordError'),
                validators: ['required', 'match:password']
            },
            address: {
                element: document.getElementById('address'),
                errorElement: document.getElementById('addressError'),
                validators: ['maxLength:100']
            },
            city: {
                element: document.getElementById('city'),
                errorElement: document.getElementById('cityError'),
                validators: ['maxLength:50']
            },
            state: {
                element: document.getElementById('state'),
                errorElement: document.getElementById('stateError'),
                validators: []
            },
            zipCode: {
                element: document.getElementById('zipCode'),
                errorElement: document.getElementById('zipCodeError'),
                validators: ['zipCode']
            },
            terms: {
                element: document.getElementById('terms'),
                errorElement: document.getElementById('termsError'),
                validators: ['required']
            }
        };
        this.init();
    }
    init() {
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            if (field.element) {
                field.element.addEventListener('input', () => {
                    this.validateField(fieldName);
                });
                field.element.addEventListener('blur', () => {
                    this.validateField(fieldName);
                });
            }
        });
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.validateForm();
        });
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetForm();
        });
        document.querySelector('.close').addEventListener('click', () => {
            document.getElementById('successModal').style.display = 'none';
        });
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('successModal');
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    validateField(fieldName) {
        const field = this.fields[fieldName];
        if (!field || !field.element) return true;
        const value = field.element.type === 'checkbox' ? 
            field.element.checked : field.element.value.trim();
        for (let validator of field.validators) {
            const [rule, param] = validator.split(':');
            const error = this.validateRule(rule, value, param, fieldName);
            if (error) {
                this.showError(fieldName, error);
                return false;
            }
        }
        this.showSuccess(fieldName);
        return true;
    }
    validateRule(rule, value, param, fieldName) {
        switch(rule) {
            case 'required':
                if (!value || value.length === 0) {
                    return 'This field is required';
                }
                break;
            case 'minLength':
                if (value && value.length < parseInt(param)) {
                    return `Minimum length is ${param} characters`;
                }
                break;
            case 'maxLength':
                if (value && value.length > parseInt(param)) {
                    return `Maximum length is ${param} characters`;
                }
                break;
            case 'email':
                if (value) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        return 'Please enter a valid email address';
                    }
                }
                break;
            case 'phone':
                if (value) {
                    const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
                    if (!phoneRegex.test(value)) {
                        return 'Please enter a valid phone number';
                    }
                }
                break;
            case 'password':
                if (value) {
                    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).+$/;
                    if (!passwordRegex.test(value)) {
                        return 'Password must contain at least one uppercase letter and one number';
                    }
                }
                break;
            case 'alphanumeric':
                if (value) {
                    const alphanumericRegex = /^[a-zA-Z0-9]+$/;
                    if (!alphanumericRegex.test(value)) {
                        return 'Only letters and numbers are allowed';
                    }
                }
                break;
            case 'name':
                if (value) {
                    const nameRegex = /^[a-zA-Z\s'-]+$/;
                    if (!nameRegex.test(value)) {
                        return 'Name can only contain letters, spaces, hyphens, and apostrophes';
                    }
                }
                break;
            case 'match':
                if (value) {
                    const matchField = this.fields[param];
                    if (matchField && value !== matchField.element.value) {
                        return 'Passwords do not match';
                    }
                }
                break;
            case 'zipCode':
                if (value) {
                    const zipRegex = /^\d{5}(-\d{4})?$/;
                    if (!zipRegex.test(value)) {
                        return 'Please enter a valid ZIP code';
                    }
                }
                break;
            }
        return null;
    }
    showError(fieldName, message) {
        const field = this.fields[fieldName];
        if (field) {
            field.element.classList.remove('valid');
            field.element.classList.add('invalid');
            if (field.errorElement) {
                field.errorElement.textContent = message;
            }
        }
    }
    showSuccess(fieldName) {
        const field = this.fields[fieldName];
        if (field) {
            field.element.classList.remove('invalid');
            if (this.isFieldValid(fieldName)) {
                field.element.classList.add('valid');
            }
            if (field.errorElement) {
                field.errorElement.textContent = '';
            }
        }
    }
    isFieldValid(fieldName) {
        const field = this.fields[fieldName];
        if (!field) return true;
        const value = field.element.type === 'checkbox' ? 
            field.element.checked : field.element.value.trim();
        for (let validator of field.validators) {
            const [rule, param] = validator.split(':');
            if (this.validateRule(rule, value, param, fieldName)) {
                return false;
            }
        }
        return true;
    }
    validateForm() {
        let isValid = true;
        Object.keys(this.fields).forEach(fieldName => {
            if (!this.validateField(fieldName)) {
                isValid = false;
            }
        });
        if (!isValid) {
            const firstError = document.querySelector('.invalid');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        this.showSuccessModal();
        this.resetForm();
    }
    showSuccessModal() {
        const modal = document.getElementById('successModal');
        modal.style.display = 'block';
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.classList.add('loading');
        setTimeout(() => {
            submitBtn.classList.remove('loading');
        }, 1000);
    }
    resetForm() {
        this.form.reset();
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            field.element.classList.remove('valid', 'invalid');
            if (field.errorElement) {
                field.errorElement.textContent = '';
            }
        });
    }
    formatPhoneNumber() {
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 0) {
                    if (value.length <= 3) {
                        value = `(${value}`;
                    } else if (value.length <= 6) {
                        value = `(${value.substring(0,3)}) ${value.substring(3)}`;
                    } else {
                        value = `(${value.substring(0,3)}) ${value.substring(3,6)}-${value.substring(6,10)}`;
                    }
                }
                e.target.value = value;
            });
        }
    }
    capitalizeName() {
        const nameInput = document.getElementById('fullName');
        if (nameInput) {
            nameInput.addEventListener('blur', (e) => {
                let value = e.target.value;
                if (value) {
                    value = value.split(' ').map(word => {
                        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
                    }).join(' ');
                    e.target.value = value;
                }
            });
        }
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const validator = new FormValidator('registrationForm');
    validator.formatPhoneNumber();
    validator.capitalizeName();
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', (e) => {
            const password = e.target.value;
            let strength = 0;
            if (password.length >= 8) strength++;
            if (password.match(/[A-Z]/)) strength++;
            if (password.match(/[0-9]/)) strength++;
            if (password.match(/[^a-zA-Z0-9]/)) strength++;
            console.log('Password strength:', strength);
        });
    }
});