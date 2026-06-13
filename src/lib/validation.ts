import type { ClassLevel } from "./constants";
import { CLASS_LEVELS, SUBJECTS_BY_CLASS } from "./constants";

export interface AdmissionFormData {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  classLevel: ClassLevel;
  subjects: string[];
}

export interface ValidationErrors {
  studentName?: string;
  parentName?: string;
  phone?: string;
  email?: string;
  classLevel?: string;
  subjects?: string;
}

const PHONE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAdmissionForm(
  data: AdmissionFormData
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.studentName.trim()) {
    errors.studentName = "Student name is required";
  } else if (data.studentName.trim().length < 2) {
    errors.studentName = "Please enter a valid student name";
  }

  if (!data.parentName.trim()) {
    errors.parentName = "Parent name is required";
  } else if (data.parentName.trim().length < 2) {
    errors.parentName = "Please enter a valid parent name";
  }

  const phone = data.phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Phone number is required";
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number";
  }

  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!data.classLevel || !CLASS_LEVELS.includes(data.classLevel)) {
    errors.classLevel = "Please select a class";
  }

  if (!data.subjects.length) {
    errors.subjects = "Select at least one subject";
  } else if (data.classLevel) {
    const validSubjects = SUBJECTS_BY_CLASS[data.classLevel];
    const invalid = data.subjects.some((s) => !validSubjects.includes(s));
    if (invalid) {
      errors.subjects = "Invalid subject selection for the chosen class";
    }
  }

  return errors;
}

export function hasValidationErrors(
  errors: ValidationErrors | FeedbackValidationErrors | Record<string, string | undefined>
) {
  return Object.keys(errors).length > 0;
}

export interface FeedbackFormData {
  name: string;
  role: string;
  rating: number;
  content: string;
}

export interface FeedbackValidationErrors {
  name?: string;
  role?: string;
  rating?: string;
  content?: string;
}

const FEEDBACK_ROLES = ["Parent", "Student"] as const;

export function validateFeedbackForm(
  data: FeedbackFormData
): FeedbackValidationErrors {
  const errors: FeedbackValidationErrors = {};

  if (!data.name.trim()) {
    errors.name = "Name is required";
  } else if (data.name.trim().length < 2) {
    errors.name = "Please enter a valid name";
  }

  if (!data.role || !FEEDBACK_ROLES.includes(data.role as (typeof FEEDBACK_ROLES)[number])) {
    errors.role = "Please select Parent or Student";
  }

  if (!data.rating || data.rating < 1 || data.rating > 5) {
    errors.rating = "Please select a rating from 1 to 5 stars";
  }

  if (!data.content.trim()) {
    errors.content = "Feedback is required";
  } else if (data.content.trim().length < 10) {
    errors.content = "Please write at least 10 characters";
  } else if (data.content.trim().length > 500) {
    errors.content = "Feedback must be under 500 characters";
  }

  return errors;
}
