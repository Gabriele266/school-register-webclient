/*
 * Copyright (c) 2024. Cavallo StrateX
 *
 * Author: Gabriele Cavallo
 * Description:
 *
 */

import axios from 'axios';
import {StudentsSection} from "./students/StudentsSection";
import {TeachersSection} from "./teachers/TeachersSection";

export const instance = axios.create({
    baseURL: 'http://localhost:8080',
    timeout: 1000,
    headers: {'X-Custom-Header': 'foobar'}
});

export const HomePage = () => {

    return (
        <div>
            <div>
                <div className="text-red-700 text-xl my-10 text-center">
                    School data basic DEMO
                </div>
                <div className="text-center text-gray-500 font-semibold">
                    Demo molto semplice riguardante le CRUD su entità e l'aggiornamento dello state.
                </div>
            </div>
            <div className="flex flex-row justify-between m-10 h-full">
                <StudentsSection/>
                <div className="p-0.5"></div>
                <TeachersSection/>
            </div>
            <div className="w-full text-center">
                Crafted by Gabriele Cavallo - Cavallo StrateX
            </div>
        </div>
    );
};