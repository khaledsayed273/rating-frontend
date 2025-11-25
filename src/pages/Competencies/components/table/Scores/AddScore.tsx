/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input } from '@heroui/input'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Form } from "@heroui/form";
import { useAddScoreMutation } from '../../../../../store/API';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    behaviorId: number;
}

interface FormData {
    min: number;
    max: number;
    score: number;
}

function AddScore({ isOpen, onClose, behaviorId }: Props) {
    const [addScoreQuery, { isLoading }] = useAddScoreMutation()

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as unknown as FormData;
        const payload = {
            ...formData,
            behaviorId: Number(behaviorId),
        };
        try {
            await addScoreQuery(payload).unwrap();
            addToast({
                title: "تم اضافة الدرجة بنجاح",
                description: "تم اضافة الدرجة بنجاح",
                color: "success",
            });
            onClose();
        } catch (error) {
            const err = error as any;
            addToast({
                title: "لم يتم اضافة الدرجة",
                description: err?.data?.message || "حدث خطأ غير متوقع",
                color: "danger",
            });
        }
    };

    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose} >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">
                            <span> اضافة الدرجات</span>
                        </ModalHeader>
                        <Form onSubmit={onSubmit}>
                            <ModalBody className='w-full'>
                                <Input name='min' size='md' placeholder={`القيمة الصغري`} errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Input name='max' size='md' placeholder={`القيمة الكبري`} errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Input name='score' size='md' placeholder={`الدرجة`} errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    اغلاق
                                </Button>
                                <Button isDisabled={isLoading} color="primary" type="submit">
                                    اضافة
                                </Button>
                            </ModalFooter>
                        </Form>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default AddScore