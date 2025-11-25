/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from '@heroui/button'
import { Modal, ModalBody, ModalContent, ModalHeader } from '@heroui/modal'
import { useDisclosure } from "@heroui/use-disclosure";
import { Input } from '@heroui/input';
import { useParams } from 'react-router';
import { Form } from '@heroui/form';
import { useEffect, useState } from 'react';
import { addToast } from '@heroui/toast';
import { Select, SelectItem } from '@heroui/select';
import { Spinner } from '@heroui/spinner';
import { useAddResultMutation, useDeleteResultMutation, useEditResultMutation, useGetResultQuery, useGetScoresByBehaviorIdQuery, useGetUserQuery } from '../../../store/API';

interface Competency {
    id?: number;
    name?: string;
    behaviors: Behavior[];
    isAllowed: boolean;
}

interface BehaviorResult {
    id?: number;
    score?: number;
    [key: string]: number | undefined;
}

interface Behavior {
    id?: number;
    title: string;
    score: number;
    scores: boolean;
    result?: BehaviorResult;
    note: string;
}

function UserDetails() {
    const { id } = useParams();
    const { isOpen: isOpenAddResult, onOpen: onOpenAddResult, onClose: onCloseAddResult } = useDisclosure();
    const { isOpen: isOpenEditResult, onOpen: onOpenEditResult, onClose: onCloseEditResult } = useDisclosure();
    const { isOpen: isOpenDeleteResult, onOpen: onOpenDeleteResult, onClose: onCloseDeleteResult } = useDisclosure();

    const [EditResult, { isSuccess: successEditResult }] = useEditResultMutation()
    const [AddResult, { isSuccess: successAddResult }] = useAddResultMutation()
    const [DeleteResult, { isSuccess: successDeleteResult }] = useDeleteResultMutation()

    const [resultId, setResultId] = useState(null as number | null)
    const [behaviorId, setBehaviorId] = useState(null as number | null)
    const [haveScores, setHaveScores] = useState(false)
    const [value, setValue] = useState("" as number | string)
    const [year, setYear] = useState(new Date().getFullYear().toString())
    const { data: result, isSuccess: isSuccessResult } = useGetResultQuery(resultId, {
        skip: resultId === null
    })


    const { data: scores, isSuccess: isSuccessScores, isFetching, refetch } = useGetScoresByBehaviorIdQuery(behaviorId, {
        skip: !haveScores || behaviorId === null,
        refetchOnMountOrArgChange: true,
    })


    const handleCloseAddResult = () => {
        onCloseAddResult()
        setResultId(null)
        setBehaviorId(null)
    }

    const handleCloseEditResult = () => {
        onCloseEditResult()
        setValue("")
        setResultId(null)
        setBehaviorId(null)
    }

    const { data } = useGetUserQuery({ userId: id, year }, {
        skip: id === null,
        refetchOnMountOrArgChange: true
    })

    const resultData = result?.result
    const user = data?.user

    const handleOpenEditResult = (resultIdParams: number, scoresBoolean: boolean) => {
        setHaveScores(scoresBoolean)
        setResultId(resultIdParams)
        setBehaviorId(resultData?.behaviorId ?? null);
        onOpenEditResult();
    }
    const handleOpenAddResult = (behaviorIdParams: number, scoresBoolean: boolean) => {
        setHaveScores(scoresBoolean)
        setBehaviorId(behaviorIdParams)
        onOpenAddResult()
    }
    const handleOpenDeleteResult = (resultIdParams: number) => {
        setResultId(resultIdParams)
        onOpenDeleteResult()
    }
    const onSubmitEditResult = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        EditResult({
            resultId, data: {
                userId: user.id,
                behaviorId: behaviorId,
                value,
                year
            }
        })
        setValue("")
    }
    const onSubmitAddResult = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        AddResult({
            userId: user.id,
            behaviorId: behaviorId,
            value,
            year
        })
        setValue("")
    }

    const onSubmitDeleteResult = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        DeleteResult({
            resultId
        })
    }

    useEffect(() => {
        if (isSuccessResult) {
            setValue(resultData?.value)
            setYear(resultData?.year)
            setBehaviorId(resultData?.behaviorId)
        }
    }, [isSuccessResult, resultData])


    useEffect(() => {
        if (successEditResult) {
            addToast({
                title: "تم تعديل الدرجة بنجاح",
                description: "تم تعديل الدرجة بنجاح",
                color: "success",
            })
            handleCloseEditResult()
        }
    }, [successEditResult])

    useEffect(() => {
        if (successAddResult) {
            addToast({
                title: "تم تفعيل الدرجة بنجاح",
                description: "تم تفعيل الدرجة بنجاح",
                color: "success",
            })
            handleCloseAddResult()
        }
    }, [successAddResult])

    useEffect(() => {
        if (successDeleteResult) {
            addToast({
                title: "تم حذف الدرجة بنجاح",
                description: "تم حذف الدرجة بنجاح",
                color: "success",
            })
            onCloseDeleteResult()
        }
    }, [successDeleteResult])

    const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setYear(e.target.value)
    }

    useEffect(() => {
        if ((isOpenAddResult || isOpenEditResult) && behaviorId && haveScores) {
            refetch();
        }
    }, [isOpenAddResult, isOpenEditResult, behaviorId, haveScores]);


    return (
        <>
            <div className="p-5 border bg-white dark:bg-darkColor border-gray-200 rounded-2xl dark:border-gray-800 mb-5">
                <div className='flex justify-between items-center border-b-2 border-gray-200 dark:border-gray-800 pb-7'>
                    <h3>بيانات المستخدم</h3>
                </div>

                <div className="mt-7">
                    <div className="space-y-6 text-xs md:text-sm">
                        <div className="grid sm:grid-cols-2 gap-10">
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">الاسم بالكامل</span>
                                {user?.fullName || "-"}
                            </h4>
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">البريد الالكتروني</span>
                                {user?.email || "-"}
                            </h4>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-10">
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">المنصب</span>
                                {user?.position || "-"}
                            </h4>
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">النوع</span>
                                {user?.gender || "-"}
                            </h4>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-10">
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">الهاتف</span>
                                {user?.phone || "-"}
                            </h4>
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">المستشفي</span>
                                {user?.hospital?.name || "-"}
                            </h4>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-10">
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">العنوان</span>
                                {user?.address || "-"}
                            </h4>
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">الصلاحية</span>
                                {user?.role?.name || "-"}
                            </h4>
                        </div>
                    </div>
                </div>
            </div>
            {user?.comptancies?.length > 0 && (
                <div className="p-5 border bg-white dark:bg-darkColor border-gray-200 rounded-2xl dark:border-gray-800 mb-5">
                    <div className='flex justify-between items-center pb-3'>
                        <h3>الجدارات</h3>
                        <Select className='w-40' defaultSelectedKeys={[year]} onChange={handleYearChange} name="year" variant="bordered" size="sm" label="السنة">
                            <SelectItem key={"2020"}>2020</SelectItem>
                            <SelectItem key={"2021"}>2021</SelectItem>
                            <SelectItem key={"2022"}>2022</SelectItem>
                            <SelectItem key={"2023"}>2023</SelectItem>
                            <SelectItem key={"2024"}>2024</SelectItem>
                            <SelectItem key={"2025"}>2025</SelectItem>
                            <SelectItem key={"2026"}>2026</SelectItem>
                            <SelectItem key={"2027"}>2027</SelectItem>
                            <SelectItem key={"2028"}>2028</SelectItem>
                            <SelectItem key={"2029"}>2029</SelectItem>
                            <SelectItem key={"2030"}>2030</SelectItem>
                        </Select>
                    </div>
                    <div className="mt-7">
                        {user?.comptancies?.map((competency: Competency) => (
                            <div key={competency.id} className="p-5 border bg-white dark:bg-darkColor border-gray-200 rounded-2xl dark:border-gray-800 mb-5">
                                <div className='flex justify-between items-center border-b-2 border-gray-200 dark:border-gray-800 pb-7'>
                                    <h3>{competency?.name}</h3>
                                </div>
                                <div className="mt-7 overflow-auto">
                                    <div className="min-w-[650px]">
                                        <div className="grid grid-cols-7 gap-10 mb-5">
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400 text-nowrap">السلوك</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400 text-nowrap">الدرجة النهائية</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400">الدرجة</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400">القيمة</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400 text-nowrap">متعدد الدرجات</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400">الملاحظة</span>
                                            </h4>
                                        </div>
                                        <div className="space-y-6 text-xs md:text-sm mb-5">
                                            {competency?.behaviors.map((behavior: Behavior) => (
                                                <div key={behavior.id} className="grid items-center grid-cols-7 gap-10">
                                                    <h4 >
                                                        {behavior?.title || "-"}
                                                    </h4>
                                                    <h4 >
                                                        {behavior?.score || "-"}
                                                    </h4>
                                                    <h4 >
                                                        {behavior?.result?.score ?? "غير مفعل"}
                                                    </h4>
                                                    <h4 >
                                                        {behavior?.result?.value ?? "غير مفعل"}
                                                    </h4>
                                                    <h4 >
                                                        {behavior?.scores ? "نعم" : "لا"}
                                                    </h4>
                                                    <h4 >
                                                        {behavior?.note || "-"}
                                                    </h4>
                                                    <div className='flex justify-center gap-5'>
                                                        {behavior?.result == null && competency?.isAllowed && (
                                                            <Button
                                                                isDisabled={behavior?.result !== null}
                                                                onPress={() => behavior?.id != null && handleOpenAddResult(behavior.id ?? 0, behavior?.scores)}
                                                                color="success"
                                                                variant="bordered"
                                                                className='w-fit'
                                                                size='sm'
                                                                endContent={
                                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                                                    </svg>
                                                                }
                                                            >
                                                                تفعيل
                                                            </Button>
                                                        )}
                                                        {behavior?.result !== null && competency?.isAllowed && (
                                                            <>
                                                                <Button
                                                                    isDisabled={behavior?.result === null}
                                                                    onPress={() => handleOpenEditResult(behavior?.result?.id ?? 0, behavior?.scores)}
                                                                    color="primary"
                                                                    className='w-fit'
                                                                    variant="bordered"
                                                                    size='sm'
                                                                    endContent={
                                                                        <svg
                                                                            className="fill-current"
                                                                            width="18"
                                                                            height="18"
                                                                            viewBox="0 0 18 18"
                                                                            fill="none"
                                                                            xmlns="http://www.w3.org/2000/svg"
                                                                        >
                                                                            <path
                                                                                fillRule="evenodd"
                                                                                clipRule="evenodd"
                                                                                d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
                                                                                fill=""
                                                                            />
                                                                        </svg>
                                                                    }
                                                                >
                                                                    تعديل
                                                                </Button>
                                                                <Button
                                                                    onPress={() => handleOpenDeleteResult(behavior?.result?.id ?? 0)}
                                                                    color="danger"
                                                                    className='w-fit'
                                                                    variant="bordered"
                                                                    size='sm'
                                                                    endContent={
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                                                        </svg>
                                                                    }
                                                                >
                                                                    حذف
                                                                </Button>
                                                            </>

                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <Modal size="2xl" isOpen={isOpenEditResult} onClose={handleCloseEditResult}>
                <ModalContent>
                    <ModalHeader>
                        تعديل السلوك لعام: {year}
                    </ModalHeader>
                    <ModalBody>

                        {(isFetching || !isSuccessScores) ? (
                            <Spinner variant="dots" />
                        ) : haveScores && scores?.scores?.length > 0 ? (
                            <table className="w-[300px]">
                                <tbody>
                                    {scores?.scores?.map((score: { min: number; max: number; score: number }) => (
                                        <tr key={score.min} className="text-gray-600 dark:text-gray-400">
                                            <td className="w-10">من</td>
                                            <td className="text-center w-16">{score.min}</td>
                                            <td className="text-center w-16">إلى</td>
                                            <td className="text-center w-16">{score.max}</td>
                                            <td className="text-center w-16">=</td>
                                            <td className="text-center w-16">{score.score}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : null}

                        <Form className='mt-2' onSubmit={onSubmitEditResult}>
                            <Input
                                name="score"
                                size="md"
                                placeholder="الدرجة"
                                value={String(value)}
                                onChange={(e) => { setValue(Number(e.target.value)) }}
                                isRequired
                                variant="bordered"
                            />
                            <div className="flex gap-3 my-5">
                                <Button variant="light" color="danger" onPress={handleCloseEditResult}>
                                    العاء
                                </Button>
                                <Button color="primary" type='submit' >
                                    تعديل
                                </Button>
                            </div>
                        </Form>
                    </ModalBody>
                </ModalContent>
            </Modal>

            <Modal size="2xl" isOpen={isOpenDeleteResult} onClose={onCloseDeleteResult}>
                <ModalContent>
                    <ModalHeader>
                        حذف السلوك لعام: {year}
                    </ModalHeader>
                    <ModalBody>
                        <h3>هل انت متاكد من حذف الدرجة</h3>
                        <Form onSubmit={onSubmitDeleteResult}>
                            <div className="flex gap-3 my-5">
                                <Button variant="light" color="danger" onPress={onCloseDeleteResult}>
                                    العاء
                                </Button>
                                <Button color="primary" type='submit' >
                                    حذف
                                </Button>
                            </div>
                        </Form>
                    </ModalBody>
                </ModalContent>
            </Modal>


            <Modal size="2xl" isOpen={isOpenAddResult} onClose={handleCloseAddResult}>
                <ModalContent>
                    <ModalHeader>
                        تفعيل السلوك لعام: {year}
                    </ModalHeader>
                    <ModalBody>
                        {(isFetching || !isSuccessScores) ? (
                            <Spinner variant="dots" />
                        ) : haveScores && scores?.scores?.length > 0 && (
                            <table className='w-[300px]'>
                                <tbody>
                                    {scores?.scores?.map((score: { min: number; max: number; score: number }) => (
                                        <tr key={score.min} className="text-gray-600 dark:text-gray-400">
                                            <td className="w-10">من</td>
                                            <td className="text-center w-16">{score.min}</td>
                                            <td className="text-center w-16">إلى</td>
                                            <td className="text-center w-16">{score.max}</td>
                                            <td className="text-center w-16">=</td>
                                            <td className="text-center w-16">{score.score}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                        <Form className='mt-2' onSubmit={onSubmitAddResult}>
                            <Input
                                name="score"
                                size="md"
                                placeholder="الدرجة"
                                value={String(value)}
                                onChange={(e) => { setValue(Number(e.target.value)) }}
                                isRequired
                                variant="bordered"
                            />
                            <div className="flex gap-3 my-5">
                                <Button variant="light" color="danger" onPress={handleCloseAddResult}>
                                    العاء
                                </Button>
                                <Button color="primary" type='submit' >
                                    تفعيل
                                </Button>
                            </div>
                        </Form>
                    </ModalBody>
                </ModalContent>
            </Modal>
        </>
    )
}

export default UserDetails