import { Input } from '@heroui/input'
import { useState } from 'react'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Switch } from "@heroui/switch";
import { useAddPermissionMutation } from '../../store/API'

type AddPermissionProps = {
    isOpen: boolean;
    onClose: () => void;
}

function AddPermission({ isOpen, onClose }: AddPermissionProps) {
    const [name, setName] = useState("")
    const [editor, setEditor] = useState(false)
    const [AddPermissionQuery, { isLoading }] = useAddPermissionMutation()

    const handleSend = async () => {
        try {
            await AddPermissionQuery({ name, editor }).unwrap()
            addToast({
                title: "تم اضافة الصلاحية بنجاح",
                description: "تم اضافة الصلاحية بنجاح",
                color: "success",
            })
            onClose();
        } catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم اضافة الصلاحية",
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
                            <ModalHeader className="flex flex-col gap-1">اضافة صلاحية</ModalHeader>
                            <ModalBody>
                                <Input value={name} onChange={(e) => setName(e.target.value)} size='md' placeholder='اسم الصلاحية' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Switch className='mt-1' checked={editor} onValueChange={setEditor} size="sm">
                                    مطور
                                </Switch>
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

export default AddPermission
