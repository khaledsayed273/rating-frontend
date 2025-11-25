import { Input } from '@heroui/input'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Select, SelectItem } from '@heroui/select'
import { Form } from "@heroui/form";
import { useEffect, useState } from 'react'
import { Spinner } from '@heroui/spinner'
import { useEditCompetencyMutation, useGetCompetencyQuery, useGetPermissionsQuery } from '../../../../store/API'

type EditCompetencyProps = {
    isOpen: boolean;
    onClose: () => void;
    competencyId: number | null;
    setCompetencyId: (id: number | null) => void
}

interface FormData {
    name: string;
    groupId: string;
    roleId: string;
}

function EditCompetencies({ isOpen, onClose, competencyId, setCompetencyId }: EditCompetencyProps) {
    const { data: competencyData, isSuccess: isSuccessCompetency, isFetching: isFetchingCompetency } = useGetCompetencyQuery(competencyId, {
        skip: competencyId === null
    })

    const [EditCompetencyQuery, { isLoading }] = useEditCompetencyMutation()

    const { data: Permissions, refetch } = useGetPermissionsQuery({})

    const [formValues, setFormValues] = useState({
        name: "",
        roleId: null,
        groupId: null
    });

    useEffect(() => {
        if (isSuccessCompetency) {
            setFormValues({
                name: competencyData?.comptancy?.name || "",
                roleId: competencyData?.comptancy?.roleId || "",
                groupId: competencyData?.comptancy?.groupId || ""
            });
        }
    }, [isSuccessCompetency, competencyData?.comptancy]);

    const handleChange = (name: string, value: string) => {
        setFormValues((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as unknown as FormData;
        const params = {
            ...formData,
            roleId: Number(formData.roleId),
            groupId: Number(formData.groupId)
        };
        try {
            await EditCompetencyQuery({ data: params, id: competencyData.comptancy.id }).unwrap()
            addToast({
                title: "تم تعديل الجدارة بنجاح",
                description: "تم تعديل الجدارة بنجاح",
                color: "success",
            })
            onClose()
            setCompetencyId(null)
        } catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم تعديل الجدارة",
                description: err?.data?.message || "حدث خطاء غير متوقع",
                color: "danger",
            })
        }
    };

    if (isFetchingCompetency) {
        return (
            <div className="flex absolute top-0 justify-center items-center h-screen w-full left-0 bg-black/40">
                <Spinner variant="dots" />
            </div>
        );
    }

    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose} >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">تعديل جدارة </ModalHeader>
                        <Form onSubmit={onSubmit}>
                            <ModalBody className='w-full'>
                                <Input
                                    name="name"
                                    size="md"
                                    placeholder="اسم الجدارة"
                                    value={formValues.name}
                                    onChange={(e) => handleChange("name", e.target.value)}
                                    isRequired
                                    variant="bordered"
                                />
                                <Select
                                    onClick={refetch}
                                    name="roleId"
                                    label="الصلاحية"
                                    variant="bordered"
                                    selectedKeys={formValues.roleId ? [`${formValues.roleId}`] : []}
                                    onChange={(e) => handleChange("roleId", e.target.value)}
                                >
                                    {Permissions?.roles
                                        ?.filter((role: { id: number; name: string; editor: boolean }) => role.editor === true)
                                        ?.map((permition: { id: number; name: string }) => (
                                            <SelectItem key={permition.id}>
                                                {permition.name}
                                            </SelectItem>
                                        ))}
                                </Select>
                                <Select
                                    onClick={refetch}
                                    name="groupId"
                                    variant="bordered"
                                    label="القسم"
                                    selectedKeys={formValues.groupId ? [`${formValues.groupId}`] : []}
                                    onChange={(e) => handleChange("groupId", e.target.value)}
                                >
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
                                    تعديل
                                </Button>
                            </ModalFooter>
                        </Form>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default EditCompetencies