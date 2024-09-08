/*
 * Copyright (c) 2024. Cavallo StrateX
 *
 * Author: Gabriele Cavallo
 * Description:
 *
 */

import {useCallback, useEffect, useState} from "react";
import {instance} from "../HomePage";
import {Student} from "../../domain/Entities";
import {Button, Intent, Spinner} from "@blueprintjs/core";
import {StudentItem} from "../utilities/items/StudentItem";
import {ModifyStudentDialog} from "./dialogs/ModifyStudentDialog";
import {StudentGradesDialog} from "../grades/studentsGrade/StudentGradesDialog";
import {CreateStudentDialog} from "./dialogs/CreateStudentDialog";

export const StudentsSection = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const [modifyStudentVisible, setModifyStudentVisible] = useState(false);
    const [studentGradesVisible, setStudentGradesVisible] = useState(false);
    const [createStudentVisible, setCreateStudentVisible] = useState(false);

    const [selectedStudent, setSelectedStudent] = useState<Student>();

    useEffect(() => {
        (async () => {
            setIsLoading(true);

            const response = await instance.get('/students');
            setStudents(response.data);

            setIsLoading(false);
        })();
    }, [setIsLoading, setStudents]);

    const handleModify = useCallback((d: Student) => {
        setStudents([...students.filter(it => it.id != d.id), d])
    }, [students, setStudents])

    const handleCreate = useCallback((d: Student) => {
        setStudents([...students, d])
    }, [students, setStudents])

    const handleDelete = useCallback(async (d: Student) => {
        await instance.delete(`/students/${d.id}`);

        setStudents(students.filter(it => it.id != d.id))
    }, [students, setStudents]);

    return (
        <div className="flex-1">
            <div className="text-center mt-10 font-bold mb-5">
                Studenti iscritti
            </div>
            {
                isLoading ? <Spinner/> :
                    <div className="border-solid border-2 overflow-auto h-80">
                        {
                            students.map(it => <StudentItem student={it}
                                                            actions={[<div>
                                                                <Button icon="book" onClick={() => {
                                                                    setSelectedStudent(it);
                                                                    setStudentGradesVisible(true)
                                                                }}/>

                                                                <Button icon="edit" onClick={() => {
                                                                    setSelectedStudent(it);
                                                                    setModifyStudentVisible(true)
                                                                }}/>

                                                                <Button icon="trash" minimal intent={Intent.DANGER}
                                                                        onClick={async () => {
                                                                            await handleDelete(it)
                                                                        }}/>
                                                            </div>]}
                                                            showOnlyYear
                                                            showCompleteName
                                                            styleType="flex justify-between gap-4 bg-blue-400 p-2 text-white m-5 rounded-xl"
                            />)
                        }

                        {
                            studentGradesVisible &&
                            <StudentGradesDialog student={selectedStudent as Student}
                                                 isVisible={studentGradesVisible}
                                                 onClose={() => setStudentGradesVisible(false)}/>
                        }

                        {
                            modifyStudentVisible &&
                            <ModifyStudentDialog student={selectedStudent as Student}
                                                 isVisible={modifyStudentVisible}
                                                 onClose={() => setModifyStudentVisible(false)}
                                                 onModify={handleModify}/>
                        }
                    </div>

            }
            <div className="p-2 flex justify-end">
                <Button icon="plus"
                        onClick={() => setCreateStudentVisible(true)}
                        intent={Intent.PRIMARY}>
                    Aggiungi studente
                </Button>
            </div>
            {
                createStudentVisible &&
                <CreateStudentDialog isVisible={createStudentVisible}
                                     onClose={
                                         () => setCreateStudentVisible(false)}
                                     onCreate={handleCreate}
                />
            }
        </div>
    );
};