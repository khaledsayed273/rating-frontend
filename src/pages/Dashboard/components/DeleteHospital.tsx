import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { useDeleteHospitalMutation } from '../../../store/API'

type props = {
    isOpen: boolean;
    onClose: () => void;
    id: number | null
}

function DeleteHospital({ isOpen, onClose, id }: props) {
    const [DeleteHospitalQuery, { isLoading }] = useDeleteHospitalMutation()

    const handleSend = async () => {
        try {
            await DeleteHospitalQuery(id).unwrap()
            addToast({
                title: "تم حذف المستشفي بنجاح",
                description: "تم حذف المستشفي بنجاح",
                color: "success",
            })
            onClose();
        } catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم حذف المستشفي",
                description: err?.data?.message || "حدث خطأ غير متوقع",
                color: "danger",
            });
        }
    }

    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">حذف مستشفي</ModalHeader>
                        <ModalBody>
                            هل انت متاكد انك تريد حذف هذه المستشفي
                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="light" onPress={onClose}>
                                اغلاق
                            </Button>
                            <Button isDisabled={isLoading} color="primary" onPress={handleSend}>
                                حذف
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default DeleteHospital
