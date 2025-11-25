import { Input } from '@heroui/input'
import { useEffect, useState } from 'react'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { useEditHospitalMutation, useGetHospitalQuery } from '../../../store/API'

type props = {
    isOpen: boolean;
    onClose: () => void;
    id: number | null
}

function EditHospital({ isOpen, onClose, id }: props) {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [EditHospitalQuery, { isLoading }] = useEditHospitalMutation()
    const { data } = useGetHospitalQuery(id);

    useEffect(() => {
        if (data) {
            setName(data.hospital.name)
            setDescription(data.hospital.description)
        }
    }, [data])

    const handleSend = async () => {
        try {
            const data = {
                name,
                description
            }
            await EditHospitalQuery({ data, id }).unwrap()
            addToast({
                title: "تم تعديل المستشفي بنجاح",
                description: "تم تعديل المستشفي بنجاح",
                color: "success",
            })
            onClose();
        } catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم تعديل المستشفي",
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
                        <ModalHeader className="flex flex-col gap-1">تعديل مستشفي</ModalHeader>
                        <ModalBody>
                            <Input value={name} onChange={(e) => setName(e.target.value)} size='md' placeholder='اسم المستشفي' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                            <Input value={description} onChange={(e) => setDescription(e.target.value)} size='md' placeholder='وصف المستشفي ' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="light" onPress={onClose}>
                                اغلاق
                            </Button>
                            <Button isDisabled={isLoading} color="primary" onPress={handleSend}>
                                تعديل
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default EditHospital
