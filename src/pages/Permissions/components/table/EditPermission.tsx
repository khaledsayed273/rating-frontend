import { Input } from '@heroui/input'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Switch } from "@heroui/switch";
import { Spinner } from '@heroui/spinner';
import { addToast } from '@heroui/toast';
import { useEffect, useState } from 'react';
import { useEditPermissionMutation, useGetPermissionQuery } from '../../../../store/API';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    id: number | null;
    setId: (id: number | null) => void;
}

function EditPermission({ isOpen, onClose, id, setId }: Props) {
    const [name, setName] = useState<string | null>('')
    const [editor, setEditor] = useState(false)

    const { data: permission, isSuccess: isSuccessPermission, isFetching: isFetchingPermission } = useGetPermissionQuery(id, {
        skip: id === null
    })
    const [editPermissionQuery, { isLoading }] = useEditPermissionMutation()

    const handleEdit = async () => {
        if (id !== null) {
            try {
                await editPermissionQuery({ id, name, editor }).unwrap()
                addToast({
                    title: "تم تعديل الصلاحية بنجاح",
                    description: "تم تعديل الصلاحية بنجاح",
                    color: "success",
                })
                setId(null)
                setName("")
                setEditor(false)
            } catch (error) {
                const err = error as { data?: { message?: string } } | undefined;
                addToast({
                    title: "لم يتم تعديل الصلاحية",
                    description: err?.data?.message || "حدث خطأ غير متوقع",
                    color: "danger",
                })
            }
        }
        onClose()
    }

    useEffect(() => {
        if (isSuccessPermission) {
            setName(permission?.role.name)
            setEditor(permission?.role.editor)
        }
    }, [isSuccessPermission, permission?.role.name, permission?.role.editor])

    if (isFetchingPermission || name === null) {
        return (
            <div className="flex absolute top-0 justify-center items-center h-screen w-full left-0 bg-black/40">
                <Spinner variant="dots" />
            </div>
        );
    }

    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">تعديل صلاحية</ModalHeader>
                        <ModalBody>
                            <Input value={name ?? ''} onChange={(e) => setName(e.target.value)} size='md' placeholder='اسم الصلاحية' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                            <Switch className='mt-1' isSelected={editor} onValueChange={setEditor} size="sm">
                                مطور
                            </Switch>
                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="light" onPress={onClose}>
                                اغلاق
                            </Button>
                            <Button isDisabled={isLoading} color="primary" onPress={handleEdit}>
                                تعديل
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default EditPermission
