/*
 * Copyright (c) 2024. Cavallo StrateX
 *
 * Author: Gabriele Cavallo
 * Description:
 *
 */

import {useCallback, useEffect, useState} from "react";
import {Button, Intent, Spinner} from "@blueprintjs/core";
import {Teacher} from "../../domain/Entities";
import {instance} from "../HomePage";
import {CreateTeacherDialog} from "./dialogs/CreateTeacherDialog";
import {TeacherItem} from "./TeachersItem";
import {TeacherGradesDialog} from "../grades/teachersGrade/TeacherGradesDialog";
import {ModifyTeacherDialog} from "./dialogs/ModifyTeacherDialog";

export const TeachersSection = () => {
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const [createTeacherVisible, setCreateTeacherVisible] = useState(false);
    const [teacherGradesVisible, setTeacherGradesVisible] = useState(false);
    const [modifyTeacherVisible, setModifyTeacherVisible] = useState(false);

    const [selectedTeacher, setSelectedTeacher] = useState<Teacher>();

    useEffect( () => {
        (async () => {
            setIsLoading(true);

            const response = await instance.get('/teachers');
            setTeachers(response.data);

            setIsLoading(false);
        })();
    }, [setIsLoading, setTeachers]);

    const handleCreate = useCallback((teacher: Teacher) => {
        setTeachers([...teachers, teacher])
    }, [teachers])

    const handleDelete = useCallback((t: Teacher) => {
        setTeachers(teachers.filter(it => it.id == t.id))
    }, [teachers, setTeachers])

    return (
        <div className="flex-1">
            <div className="text-center mt-10 mb-5 font-bold">
                Insegnanti
            </div>
            {
                isLoading ? <Spinner/> :
                    <div className="border-solid border-2 overflow-auto h-80">
                        {
                            teachers.map(it => <TeacherItem teacher={it}
                                                            actions={[<div>
                                                                <Button icon="book" onClick={() => {
                                                                    setSelectedTeacher(it);
                                                                    setTeacherGradesVisible(true)
                                                                }}/>

                                                                <Button icon="edit" onClick={() => {
                                                                    setSelectedTeacher(it);
                                                                    setModifyTeacherVisible(true);
                                                                } }/>

                                                                <Button icon="trash" minimal intent={ Intent.DANGER } onClick={ async () => {
                                                                    await instance.delete(`/teachers/${it.id}`);
                                                                    await handleDelete(it)
                                                                } }/>
                                                            </div> ]}
                            />)
                        }

                        {
                            teacherGradesVisible &&
                            <TeacherGradesDialog teacher={ selectedTeacher as Teacher }
                                                 isVisible={ teacherGradesVisible }
                                                 onClose={ () => setTeacherGradesVisible(false) }/>
                        }

                        {
                            modifyTeacherVisible &&
                            <ModifyTeacherDialog teacher={ selectedTeacher as Teacher }
                                                 isVisible={ modifyTeacherVisible }
                                                 onClose={ () => setModifyTeacherVisible(false) }
                                                 onModify={ it => {console.log(it);} }/>
                        }
                    </div>
            }
            <div className="p-2 flex justify-end">
                <Button icon="plus" onClick={() => setCreateTeacherVisible(true)}
                        intent={Intent.PRIMARY}>
                    Aggiungi insegnante
                </Button>
            </div>
            {
                createTeacherVisible &&
                <CreateTeacherDialog isVisible={createTeacherVisible}
                                     onCreate={handleCreate}
                                     onClose={() => setCreateTeacherVisible(false)}
                /> }
        </div>
    );
};