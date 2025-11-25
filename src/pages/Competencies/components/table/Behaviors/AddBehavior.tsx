import { Input } from '@heroui/input'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Form } from "@heroui/form";
import { useAddBehaviorMutation } from '../../../../../store/API'

type AddBehaviorProps = {
    isOpen: boolean;
    onClose: () => void;
    competencyId: number | null;
}

interface FormData {
    title: string;
    competencyId: string;
    note: string;
    score: string;
}

function AddBehavior({ isOpen, onClose, competencyId }: AddBehaviorProps) {
    const [addBehaviorQuery, { isLoading }] = useAddBehaviorMutation()
    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as unknown as FormData;
        const params = {
            ...formData,
            score: Number(formData.score),
            comptancyId: competencyId,
        };
        try {
            await addBehaviorQuery({ data: params }).unwrap()
            addToast({
                title: "تم اضافة السلوك بنجاح",
                description: "تم اضافة السلوك بنجاح",
                color: "success",
            })
            onClose()
        }
        catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم اضافة السلوك",
                description: err?.data?.message || "حدث خطاء غير متوقع",
                color: "danger",
            })
        }
    };

    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">اضافة سلوك جديد</ModalHeader>
                        <Form onSubmit={onSubmit}>
                            <ModalBody className='w-full'>
                                <Input
                                    name="title"
                                    size="md"
                                    placeholder="اسم السلوك"
                                    isRequired
                                    variant="bordered"
                                />
                                <Input
                                    name="score"
                                    size="md"
                                    placeholder="الدرجة"
                                    isRequired
                                    variant="bordered"
                                />
                                <Input
                                    name="note"
                                    size="md"
                                    placeholder="الملاحظة"
                                    variant="bordered"
                                />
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

export default AddBehavior
