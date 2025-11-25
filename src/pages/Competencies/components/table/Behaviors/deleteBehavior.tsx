import { Button } from "@heroui/button";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter
} from "@heroui/modal";
import { addToast } from "@heroui/toast";
import { useDeleteBehaviorMutation } from "../../../../../store/API";

function DeleteBehavior({ behaviorId, setBehaviorId, isOpen, onClose }: { behaviorId: number | null, setBehaviorId: (id: number | null) => void, isOpen: boolean, onClose: () => void }) {
    const [deleteBehaviorQuery, { isLoading }] = useDeleteBehaviorMutation()

    const deleteBehavior = async () => {
        if (behaviorId !== null) {
            try {
                await deleteBehaviorQuery(behaviorId).unwrap()
                addToast({
                    title: "تم حذف السلوك بنجاح",
                    description: "تم حذف السلوك بنجاح",
                    color: "success",
                })
                setBehaviorId(null)
            } catch (error) {
                const err = error as { data?: { message?: string } } | undefined;
                addToast({
                    title: "لم يتم حذف السلوك",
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
                        <ModalHeader className="flex flex-col gap-1">حذف السلوك</ModalHeader>
                        <ModalBody>
                            <p>
                                هل أنت متأكد من حذف هذا السلوك؟
                            </p>
                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="light" onPress={onClose}>
                                الغاء
                            </Button>
                            <Button isDisabled={isLoading} color="primary" onPress={deleteBehavior}>
                                نعم
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default DeleteBehavior
