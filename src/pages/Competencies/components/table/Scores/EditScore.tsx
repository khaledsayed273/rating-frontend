/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input } from '@heroui/input'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Form } from "@heroui/form";
import { useEffect, useState } from 'react'
import { useEditScoreMutation, useGetScoreByIdQuery } from '../../../../../store/API';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    scoreId: number | null;
    behaviorId: number | null;
}

function EditScore({ isOpen, onClose, scoreId, behaviorId }: Props) {
    const { data, isSuccess } = useGetScoreByIdQuery(scoreId, {
        skip: scoreId === null
    })

    const [editScoreQuery, { isLoading }] = useEditScoreMutation()

    const [formData, setFormData] = useState({
        min: '',
        max: '',
        score: '',
    })

    const handleChange = (name: string, value: string) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const payload = {
            ...formData,
            behaviorId: Number(behaviorId),
        };
        try {
            await editScoreQuery({ data: payload, id: Number(scoreId) }).unwrap();
            addToast({
                title: "تم تعديل الدرجة بنجاح",
                description: "تم تعديل الدرجة بنجاح",
                color: "success",
            });
            onClose();
        } catch (error) {
            const err = error as any;
            addToast({
                title: "لم يتم تعديل الدرجة",
                description: err?.data?.message || "حدث خطأ غير متوقع",
                color: "danger",
            });
        }
    };

    useEffect(() => {
        if (isSuccess) {
            setFormData({
                min: data.score.min,
                max: data.score.max,
                score: data.score.score,
            })
        }
    }, [isSuccess, data])

    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose} >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">
                            <span> تعديل الدرجات</span>
                        </ModalHeader>
                        <Form onSubmit={onSubmit}>
                            <ModalBody className='w-full'>
                                <Input value={formData.min} onChange={(e) => handleChange(e.target.name, e.target.value)} name='min' size='md' placeholder={`القيمة الصغري`} errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Input value={formData.max} onChange={(e) => handleChange(e.target.name, e.target.value)} name='max' size='md' placeholder={`القيمة الكبري`} errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Input value={formData.score} onChange={(e) => handleChange(e.target.name, e.target.value)} name='score' size='md' placeholder={`الدرجة`} errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    اغلاق
                                </Button>
                                <Button isDisabled={isLoading} color="primary" type="submit">
                                    تعديل
                                </Button>
                            </ModalFooter>
                        </Form>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default EditScore