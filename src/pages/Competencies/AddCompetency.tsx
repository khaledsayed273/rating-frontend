import { Input } from '@heroui/input'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Select, SelectItem } from '@heroui/select'
import { Form } from "@heroui/form";
import { useAddCompetencyMutation, useGetPermissionsQuery } from '../../store/API'

type AddCompetencyProps = {
    isOpen: boolean;
    onClose: () => void;
}

interface FormData {
    name: string;
    roleId: string;
    groupId: string;
}

function AddCompetency({ isOpen, onClose }: AddCompetencyProps) {
    const userRoleId = Number(localStorage.getItem("roleId"));

    const [addCompetencyQuery, { isLoading }] = useAddCompetencyMutation()
    const { data: Permissions, refetch } = useGetPermissionsQuery({})

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as unknown as FormData;
        const params = {
            ...formData,
            roleId: Number(formData.roleId),
            groupId: Number(formData.groupId)
        };
        try {
            await addCompetencyQuery(params).unwrap()
            addToast({
                title: "تم اضافة الجدارة بنجاح",
                description: "تم اضافة الجدارة بنجاح",
                color: "success",
            })
            onClose()
        }
        catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم اضافة الجدارة",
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
                        <ModalHeader className="flex flex-col gap-1">اضافة جدارة جديدة</ModalHeader>
                        <Form onSubmit={onSubmit}>
                            <ModalBody className='w-full'>
                                <Input name='name' size='md' placeholder={`اسم الجدارة`} errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Select onClick={refetch} name="roleId" variant="bordered" size="sm" label="الصلاحية">
                                    {Permissions?.roles
                                        ?.filter((role: { id: number; name: string; editor: boolean }) => {
                                            if (!role.editor) return false;
                                            if (userRoleId === 1) return true;
                                            return role.id !== userRoleId;
                                        })
                                        ?.map((permition: { id: number; name: string }) => (
                                            <SelectItem key={permition.id}>
                                                {permition.name}
                                            </SelectItem>
                                        ))}
                                </Select>
                                <Select onClick={refetch} name="groupId" variant="bordered" size="sm" label="القسم">
                                    {Permissions?.roles
                                        ?.filter((role: { id: number; name: string; editor: boolean }) => role.editor != true)
                                        ?.map((permition: { id: number; name: string }) => (
                                            <SelectItem key={permition.id}>
                                                {permition.name}
                                            </SelectItem>
                                        ))}
                                </Select>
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

export default AddCompetency
