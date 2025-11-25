import { Button } from "@heroui/button";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter
} from "@heroui/modal";
import { addToast } from "@heroui/toast";
import { useDeleteCompetencyMutation } from "../../../../store/API";

function DeleteCompetency({ competencyId, isOpen, onClose, setCompetencyId }: { competencyId: number | null, isOpen: boolean, onClose: () => void, setCompetencyId: (id: number | null) => void }) {

    const [deleteCompetencyQuery, { isLoading }] = useDeleteCompetencyMutation()

    const handleDelete = async () => {
        if (competencyId !== null) {
            try {
                await deleteCompetencyQuery(competencyId).unwrap()
                addToast({
                    title: "تم حذف الجدارة بنجاح",
                    description: "تم حذف الجدارة بنجاح",
                    color: "success",
                })
                setCompetencyId(null)

            } catch (error) {
                const err = error as { data?: { message?: string } } | undefined;
                addToast({
                    title: "لم يتم حذف الجدارة",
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
                        <ModalHeader className="flex flex-col gap-1">حذف جدارة</ModalHeader>
                        <ModalBody>
                            <p>
                                هل أنت متأكد من حذف هذه الجدارة؟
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

export default DeleteCompetency
