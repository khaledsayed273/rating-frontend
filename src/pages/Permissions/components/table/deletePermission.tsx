import { Button } from "@heroui/button";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter
} from "@heroui/modal";
import { addToast } from "@heroui/toast";
import { useDeletePermissionMutation } from "../../../../store/API";

function DeletePermission({ id, setId, isOpen, onClose }: { id: number | null, setId: (id: number | null) => void, isOpen: boolean, onClose: () => void }) {
    const [deletePermissionQuery, { isLoading }] = useDeletePermissionMutation()

    const handleDelete = async () => {
        if (id !== null) {
            try {
                await deletePermissionQuery(id).unwrap()
                addToast({
                    title: "تم حذف الصلاحية بنجاح",
                    description: "تم حذف الصلاحية بنجاح",
                    color: "success",
                })
                setId(null)
            } catch (error) {
                const err = error as { data?: { message?: string } } | undefined;
                addToast({
                    title: "لم يتم حذف الصلاحية",
                    description: err?.data?.message || "حدث خطأ غير متوقع",
                    color: "danger",
                })
            }
        }
        onClose()
    }

    return (
        <Modal isOpen={isOpen} size={"md"} onClose={onClose}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">حذف الصلاحية</ModalHeader>
                        <ModalBody>
                            <p>
                                هل أنت متأكد من حذف الصلاحية؟
                            </p>
                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="light" onPress={onClose}>
                                الغاء
                            </Button>
                            <Button isDisabled={isLoading} color="primary" onPress={handleDelete}>
                                نعم
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default DeletePermission
