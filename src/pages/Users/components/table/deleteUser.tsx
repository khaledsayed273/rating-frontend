import { Button } from "@heroui/button";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter
} from "@heroui/modal";
import { addToast } from "@heroui/toast";
import { useDeleteUserMutation } from "../../../../store/API";

type Props = {
    id: number | null,
    setId: (id: number | null) => void,
    isOpen: boolean,
    onClose: () => void
}


function DeleteUser({ id, setId, isOpen, onClose }: Props) {

    const [deleteUserQuery, { isLoading }] = useDeleteUserMutation()

    const handleDelete = async () => {
        if (id !== null) {
            try {
                await deleteUserQuery(id).unwrap()
                addToast({
                    title: "تم حذف المستخدم بنجاح",
                    description: "تم حذف المستخدم بنجاح",
                    color: "success",
                })
                setId(null)
            } catch (error) {
                const err = error as { data?: { message?: string } } | undefined;
                addToast({
                    title: "لم يتم حذف المستخدم",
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
                        <ModalHeader className="flex flex-col gap-1">حذف مستخدم</ModalHeader>
                        <ModalBody>
                            <p>
                                هل أنت متأكد من حذف مستخدم؟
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

export default DeleteUser
