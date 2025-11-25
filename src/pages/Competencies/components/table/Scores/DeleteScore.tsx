/* eslint-disable @typescript-eslint/no-explicit-any */
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Form } from "@heroui/form";
import { useDeleteScoreMutation } from '../../../../../store/API';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    scoreId: number | null;
}

function DeleteScore({ isOpen, onClose, scoreId }: Props) {
    const [deleteScoreQuery, { isLoading }] = useDeleteScoreMutation()

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await deleteScoreQuery(scoreId).unwrap();
            addToast({
                title: "تم حذف الدرجة بنجاح",
                description: "تم حذف الدرجة بنجاح",
                color: "success",
            });
            onClose();
        } catch (error) {
            const err = error as any;
            addToast({
                title: "لم يتم حذف الدرجة",
                description: err?.data?.message || "حدث خطاء غير متوقع",
                color: "danger",
            });
        }
    }

    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose} >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">
                            <span> حذف الدرجة</span>
                        </ModalHeader>
                        <Form onSubmit={onSubmit}>
                            <ModalBody className='w-full'>
                                هل انت متاكد انك تريد حذف هذه الدرجة
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    اغلاق
                                </Button>
                                <Button isDisabled={isLoading} color="primary" type="submit">
                                    حذف
                                </Button>
                            </ModalFooter>
                        </Form>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default DeleteScore