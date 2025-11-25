import { Input } from '@heroui/input'
import { useState } from 'react'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { useAddHospitalMutation } from '../../../store/API'

type props = {
    isOpen: boolean;
    onClose: () => void;
}

function AddHospital({ isOpen, onClose }: props) {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [AddHospitalQuery, { isLoading }] = useAddHospitalMutation()

    const handleSend = async () => {
        try {
            await AddHospitalQuery({ name, description }).unwrap()
            addToast({
                title: "تم اضافة المستشفي بنجاح",
                description: "تم اضافة المستشفي بنجاح",
                color: "success",
            })
            onClose();
        } catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم اضافة المستشفي",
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
                        <ModalHeader className="flex flex-col gap-1">اضافة مستشفي</ModalHeader>
                        <ModalBody>
                            <Input value={name} onChange={(e) => setName(e.target.value)} size='md' placeholder='اسم المستشفي' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                            <Input value={description} onChange={(e) => setDescription(e.target.value)} size='md' placeholder='وصف المستشفي ' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="light" onPress={onClose}>
                                اغلاق
                            </Button>
                            <Button isDisabled={isLoading} color="primary" onPress={handleSend}>
                                اضافة
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default AddHospital
