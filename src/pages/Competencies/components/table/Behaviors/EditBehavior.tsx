import { Input } from '@heroui/input'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Form } from "@heroui/form";
import { useEffect, useState } from 'react'
import { Spinner } from '@heroui/spinner';
import { useEditBehaviorMutation, useGetBehaviorQuery } from '../../../../../store/API';

type EditBehaviorProps = {
    isOpen: boolean;
    onClose: () => void;
    behaviorId: number | null,
    setBehaviorId: (id: number | null) => void
}

interface FormData {
    title: string;
    note: string;
    comptancyId: string;
    score: string;
}

function EditBehavior({ isOpen, onClose, behaviorId, setBehaviorId }: EditBehaviorProps) {
    const [EditBehaviorQuery, { isLoading }] = useEditBehaviorMutation()

    const { data: behaviorData, isSuccess: isSuccessBehavior, isFetching: isFetchBehavior } = useGetBehaviorQuery(behaviorId, {
        skip: behaviorId === null
    })

    const [formValues, setFormValues] = useState({
        title: "",
        score: "",
        comptancyId: "",
        note: ""
    });

    useEffect(() => {
        if (isSuccessBehavior) {
            setFormValues({
                title: behaviorData?.behavior.title || "",
                note: behaviorData?.behavior.note || "",
                comptancyId: behaviorData?.behavior.comptancyId || "",
                score: behaviorData?.behavior.score || "",
            });
        }
    }, [isSuccessBehavior, behaviorData]);

    const handleChange = (name: string, value: string) => {
        setFormValues((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as unknown as FormData;
        const params = {
            ...formData,
            comptancyId: Number(behaviorData?.behavior.comptancyId),
            score: Number(formData.score),

        };
        try {
            await EditBehaviorQuery({ data: params, id: behaviorId }).unwrap()
            addToast({
                title: "تم تعديل السلوك بنجاح",
                description: "تم تعديل السلوك بنجاح",
                color: "success",
            })
            onClose()
            setBehaviorId(null)

        } catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم تعديل السلوك",
                description: err?.data?.message || "حدث خطاء غير متوقع",
                color: "danger",
            })
        }
    };

    if (isFetchBehavior) {
        return (
            <div className="flex absolute top-0 justify-center items-center h-screen w-full left-0 bg-black/40">
                <Spinner variant="dots" />
            </div>
        );
    }

    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose} >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">تعديل سلوك </ModalHeader>
                        <Form onSubmit={onSubmit}>
                            <ModalBody className='w-full'>
                                <Input
                                    name="title"
                                    size="md"
                                    placeholder="اسم السلوك"
                                    value={formValues.title}
                                    onChange={(e) => handleChange("title", e.target.value)}
                                    isRequired
                                    variant="bordered"
                                />
                                <Input
                                    name="score"
                                    size="md"
                                    placeholder="الدرجة"
                                    value={formValues.score}
                                    onChange={(e) => handleChange("score", e.target.value)}
                                    isRequired
                                    variant="bordered"
                                />
                                <Input
                                    name="note"
                                    size="md"
                                    placeholder="الملاحظة"
                                    value={formValues.note}
                                    onChange={(e) => handleChange("note", e.target.value)}
                                    variant="bordered"
                                />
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

export default EditBehavior