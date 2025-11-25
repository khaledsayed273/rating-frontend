import { Input } from '@heroui/input'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Select, SelectItem } from '@heroui/select'
import { Form } from "@heroui/form";
import { useAddUserMutation, useGetHospitalsQuery, useGetPermissionsQuery } from '../../store/API'

type AddUserProps = {
    isOpen: boolean;
    onClose: () => void;
}

interface FormData {
    email: string;
    password: string;
    roleId: string;
    hospitalId: string;
}

function AddUser({ isOpen, onClose }: AddUserProps) {
    const [addUserQuery, { isLoading }] = useAddUserMutation()
    const { data: Permissions, refetch } = useGetPermissionsQuery({})
    const { data: Hospitals, refetch: refetchHospitals } = useGetHospitalsQuery({})
    const userId = Number(localStorage.getItem("roleId"));

    const filteredRoles = Permissions?.roles?.filter(
        (role: { id: number; name: string }) => {
            if (userId === 1) return true;
            return role.id !== userId;
        }
    );


    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as unknown as FormData;
        const params = {
            ...formData,
            roleId: Number(formData.roleId),
            hospitalId: Number(formData.hospitalId),
        };
        try {
            await addUserQuery(params).unwrap()
            addToast({
                title: "تم اضافة المستخدم بنجاح",
                description: "تم اضافة المستخدم بنجاح",
                color: "success",
            })
            onClose()
        } catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم اضافة المستخدم",
                description: err?.data?.message || "حدث خطأ غير متوقع",
                color: "danger",
            })
        }
    };
    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">اضافة مستخدم جديد</ModalHeader>
                        <Form onSubmit={onSubmit}>
                            <ModalBody className='w-full'>
                                <Input name='fullName' size='md' placeholder={`اسم المستخدم`} errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Input name='email' size='md' placeholder='الايميل' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Input name='password' type='password' size='md' placeholder='كلمة المرور' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Input name='phone' size='md' placeholder='الهاتف' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                {userId !== 3 && (
                                    <Select isRequired={userId !== 1} onClick={refetchHospitals} name="hospitalId" variant="bordered" size="sm" label="المستشفي">
                                        {Hospitals?.hospitals?.map((hospital: { id: number; name: string }) => (
                                            <SelectItem key={hospital.id}>
                                                {hospital.name}
                                            </SelectItem>
                                        ))}
                                    </Select>
                                )}
                                <Input name='position' size='md' placeholder='المسمي الوظيفي' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Input name='address' size='md' placeholder='العنوان' errorMessage="هذا الحقل مطلوب" isRequired variant='bordered' />
                                <Select
                                    name="gender"
                                    label="النوع"
                                    variant="bordered"
                                >
                                    <SelectItem key={"MALE"}>MALE</SelectItem>
                                    <SelectItem key={"FEMALE"}>FEMALE</SelectItem>
                                </Select>
                                <Select onClick={refetch} name="roleId" variant="bordered" size="sm" label="الصلاحيات">
                                    {filteredRoles?.map((permition: { id: number; name: string }) => (
                                        <SelectItem key={permition.id}>{permition.name}</SelectItem>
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

export default AddUser
