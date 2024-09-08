/*
 * Copyright (c) 2022-2024. Cavallo StrateX
 *
 * Author: Gabriele Cavallo
 * Description:
 *
 */

export interface Student {
  id: string;
  name: string;
  surname: string;
  birthDate: number;
  tel: string;
  email: string;
}

export interface Teacher {
  id: string;
  name: string;
  surname: string;
  tel: string;
  email: string;
  address: string;
  subject: string;
}

export interface Grade {
  id: string;
  studentID: string;
  teacherID: string;
  value: number;
  subject: string;
  dateTime: number;
  description: string;
}