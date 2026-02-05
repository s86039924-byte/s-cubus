/**
 * Form Validation Helper Functions
 * Provides comprehensive validation utilities for forms and user input
 */

export interface ValidationRule {
  validate: (value: any) => boolean;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export interface FieldValidationOptions {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: ValidationRule[];
  transform?: (value: string) => string;
}

/**
 * Common validation patterns
 */
export const patterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[\+]?[1-9][\d]{0,15}$/,
  indianPhone: /^(\+91[\-\s]?)?[0]?(91)?[789]\d{9}$/,
  url: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
  alphanumeric: /^[a-zA-Z0-9]+$/,
  alphabetic: /^[a-zA-Z]+$/,
  numeric: /^\d+$/,
  decimal: /^\d+(\.\d+)?$/,
  strongPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  pincode: /^[1-9][0-9]{5}$/,
  panCard: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
  aadhar: /^\d{4}\s?\d{4}\s?\d{4}$/
};

/**
 * Validate email address
 */
export function validateEmail(email: string): ValidationResult {
  const errors: string[] = [];
  
  if (!email || email.trim() === '') {
    errors.push('Email is required');
  } else if (!patterns.email.test(email.trim())) {
    errors.push('Please enter a valid email address');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validate phone number
 */
export function validatePhone(phone: string, useIndianFormat = true): ValidationResult {
  const errors: string[] = [];
  
  if (!phone || phone.trim() === '') {
    errors.push('Phone number is required');
  } else {
    const pattern = useIndianFormat ? patterns.indianPhone : patterns.phone;
    if (!pattern.test(phone.trim())) {
      errors.push('Please enter a valid phone number');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validate required field
 */
export function validateRequired(value: any, fieldName = 'Field'): ValidationResult {
  const errors: string[] = [];
  
  if (value === null || value === undefined || String(value).trim() === '') {
    errors.push(`${fieldName} is required`);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validate string length
 */
export function validateLength(
  value: string,
  minLength?: number,
  maxLength?: number,
  fieldName = 'Field'
): ValidationResult {
  const errors: string[] = [];
  const length = value ? value.length : 0;
  
  if (minLength !== undefined && length < minLength) {
    errors.push(`${fieldName} must be at least ${minLength} characters long`);
  }
  
  if (maxLength !== undefined && length > maxLength) {
    errors.push(`${fieldName} must not exceed ${maxLength} characters`);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validate against pattern
 */
export function validatePattern(
  value: string,
  pattern: RegExp,
  message = 'Invalid format'
): ValidationResult {
  const errors: string[] = [];
  
  if (value && !pattern.test(value)) {
    errors.push(message);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): ValidationResult {
  const errors: string[] = [];
  
  if (!password) {
    errors.push('Password is required');
    return { isValid: false, errors };
  }
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[@$!%*?&]/.test(password)) {
    errors.push('Password must contain at least one special character (@$!%*?&)');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validate field with multiple rules
 */
export function validateField(
  value: any,
  options: FieldValidationOptions,
  fieldName = 'Field'
): ValidationResult {
  const errors: string[] = [];
  
  // Transform value if needed
  const transformedValue = options.transform ? options.transform(String(value)) : value;
  
  // Required validation
  if (options.required) {
    const requiredResult = validateRequired(transformedValue, fieldName);
    if (!requiredResult.isValid) {
      errors.push(...requiredResult.errors);
      // If required validation fails, skip other validations
      return { isValid: false, errors };
    }
  }
  
  // Skip other validations if value is empty and not required
  if (!transformedValue || String(transformedValue).trim() === '') {
    return { isValid: true, errors: [] };
  }
  
  const stringValue = String(transformedValue);
  
  // Length validation
  if (options.minLength !== undefined || options.maxLength !== undefined) {
    const lengthResult = validateLength(stringValue, options.minLength, options.maxLength, fieldName);
    if (!lengthResult.isValid) {
      errors.push(...lengthResult.errors);
    }
  }
  
  // Pattern validation
  if (options.pattern) {
    const patternResult = validatePattern(stringValue, options.pattern, `${fieldName} format is invalid`);
    if (!patternResult.isValid) {
      errors.push(...patternResult.errors);
    }
  }
  
  // Custom validation rules
  if (options.custom) {
    options.custom.forEach(rule => {
      if (!rule.validate(transformedValue)) {
        errors.push(rule.message);
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validate entire form
 */
export function validateForm(
  formData: Record<string, any>,
  validationRules: Record<string, FieldValidationOptions>
): Record<string, ValidationResult> {
  const results: Record<string, ValidationResult> = {};
  
  Object.entries(validationRules).forEach(([fieldName, options]) => {
    const value = formData[fieldName];
    results[fieldName] = validateField(value, options, fieldName);
  });
  
  return results;
}

/**
 * Check if form validation results are all valid
 */
export function isFormValid(validationResults: Record<string, ValidationResult>): boolean {
  return Object.values(validationResults).every(result => result.isValid);
}

/**
 * Get all form validation errors
 */
export function getFormErrors(validationResults: Record<string, ValidationResult>): string[] {
  const errors: string[] = [];
  
  Object.values(validationResults).forEach(result => {
    if (!result.isValid) {
      errors.push(...result.errors);
    }
  });
  
  return errors;
}

/**
 * Real-time validation class for form fields
 */
export class FieldValidator {
  private element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
  private options: FieldValidationOptions;
  private fieldName: string;
  private errorElement?: HTMLElement;
  private isValid = true;

  constructor(
    element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
    options: FieldValidationOptions,
    fieldName?: string
  ) {
    this.element = element;
    this.options = options;
    this.fieldName = fieldName || element.name || element.id || 'Field';
    
    this.setupValidation();
  }

  private setupValidation(): void {
    // Create error display element
    this.createErrorElement();
    
    // Add event listeners
    this.element.addEventListener('blur', this.validate.bind(this));
    this.element.addEventListener('input', this.debounceValidate.bind(this));
  }

  private createErrorElement(): void {
    const errorId = `${this.element.id || this.element.name}-error`;
    this.errorElement = document.getElementById(errorId) || undefined;
    
    if (!this.errorElement) {
      this.errorElement = document.createElement('div');
      this.errorElement.id = errorId;
      this.errorElement.className = 'field-error';
      this.errorElement.setAttribute('role', 'alert');
      this.errorElement.setAttribute('aria-live', 'polite');
      
      // Insert after the input element
      this.element.parentNode?.insertBefore(this.errorElement, this.element.nextSibling);
    }
  }

  private debounceValidate = this.debounce(this.validate.bind(this), 300);

  private debounce(func: (...args: any[]) => any, wait: number): (...args: any[]) => void {
    let timeout: NodeJS.Timeout;
    return (...args: any[]) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  public validate(): boolean {
    const result = validateField(this.element.value, this.options, this.fieldName);
    
    this.isValid = result.isValid;
    this.updateUI(result);
    
    return result.isValid;
  }

  private updateUI(result: ValidationResult): void {
    // Update element classes
    this.element.classList.toggle('invalid', !result.isValid);
    this.element.classList.toggle('valid', result.isValid);
    
    // Update ARIA attributes
    this.element.setAttribute('aria-invalid', String(!result.isValid));
    
    if (this.errorElement) {
      if (result.isValid) {
        this.errorElement.textContent = '';
        this.errorElement.style.display = 'none';
      } else {
        this.errorElement.textContent = result.errors[0]; // Show first error
        this.errorElement.style.display = 'block';
      }
    }
  }

  public getIsValid(): boolean {
    return this.isValid;
  }

  public destroy(): void {
    this.element.removeEventListener('blur', this.validate.bind(this));
    this.element.removeEventListener('input', this.debounceValidate);
    
    if (this.errorElement && this.errorElement.parentNode) {
      this.errorElement.parentNode.removeChild(this.errorElement);
    }
  }
}

/**
 * Form validation manager
 */
export class FormValidator {
  private form: HTMLFormElement;
  private validators: Map<string, FieldValidator> = new Map();
  private validationRules: Record<string, FieldValidationOptions>;

  constructor(form: HTMLFormElement, validationRules: Record<string, FieldValidationOptions>) {
    this.form = form;
    this.validationRules = validationRules;
    
    this.setupValidation();
  }

  private setupValidation(): void {
    // Create validators for each field
    Object.entries(this.validationRules).forEach(([fieldName, options]) => {
      const element = this.form.querySelector(`[name="${fieldName}"]`) as 
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
      
      if (element) {
        const validator = new FieldValidator(element, options, fieldName);
        this.validators.set(fieldName, validator);
      }
    });

    // Prevent form submission if invalid
    this.form.addEventListener('submit', this.handleSubmit.bind(this));
  }

  private handleSubmit(event: Event): void {
    event.preventDefault();
    
    if (this.validateAll()) {
      // Form is valid, allow submission
      const submitEvent = new CustomEvent('validsubmit', {
        detail: this.getFormData()
      });
      this.form.dispatchEvent(submitEvent);
    }
  }

  public validateAll(): boolean {
    let isValid = true;
    
    this.validators.forEach(validator => {
      if (!validator.validate()) {
        isValid = false;
      }
    });
    
    return isValid;
  }

  public getFormData(): Record<string, any> {
    const formData = new FormData(this.form);
    const data: Record<string, any> = {};
    
    formData.forEach((value, key) => {
      data[key] = value;
    });
    
    return data;
  }

  public destroy(): void {
    this.validators.forEach(validator => validator.destroy());
    this.validators.clear();
    
    this.form.removeEventListener('submit', this.handleSubmit.bind(this));
  }
}