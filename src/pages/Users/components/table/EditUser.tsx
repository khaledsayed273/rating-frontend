/* eslint-disable react-hooks/exhaustive-deps */
import { Input } from '@heroui/input'
import { addToast } from '@heroui/toast'
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/modal'
import { Button } from '@heroui/button'
import { Select, SelectItem } from '@heroui/select'
import { Form } from "@heroui/form";
import { useEffect, useState } from 'react'
import { Spinner } from '@heroui/spinner'
import { useEditUserMutation, useGetHospitalsQuery, useGetPermissionsQuery, useGetUserQuery } from '../../../../store/API'

type EditUserProps = {
    id: number | null;
    setId: (id: number | null) => void,
    isOpen: boolean;
    onClose: () => void;
}

interface FormData {
    email: string;
    password: string;
    roleId: string;
    hospitalId: string;
}

function EditUser({ id, setId, isOpen, onClose }: EditUserProps) {
    const [EditUserQuery, { isLoading }] = useEditUserMutation()
    const { data: userData, isSuccess: isSuccessUser, isFetching, isError, error, refetch: refetchUser } = useGetUserQuery({ userId: id }, {
        skip: id === null
    })
    const userId = Number(localStorage.getItem("roleId"));

    useEffect(() => {
        refetchUser()
    }, [isOpen])

    const { data: Permissions, refetch } = useGetPermissionsQuery({})

    const { data: Hospitals, refetch: refetchHospitals } = useGetHospitalsQuery({})

    const [formValues, setFormValues] = useState({
        fullName: "",
        email: "",
        phone: "",
        hospitalId: "",
        position: "",
        address: "",
        gender: "",
        roleId: null
    });

    const [errorShown, setErrorShown] = useState(false);

    useEffect(() => {
        if (isSuccessUser) {
            setFormValues({
                fullName: userData?.user?.fullName || "",
                email: userData?.user?.email || "",
                phone: userData?.user?.phone || "",
                hospitalId: userData?.user?.hospitalId || "",
                position: userData?.user?.position || "",
                address: userData?.user?.address || "",
                gender: userData?.user?.gender || "",
                roleId: userData?.user?.role?.id
            });
        }
    }, [isSuccessUser, userData?.user])

    const handleChange = (name: string, value: string) => {
        setFormValues((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as unknown as FormData;
        const params = {
            ...formData,
            roleId: Number(formData.roleId),
            hospitalId: Number(formData.hospitalId)
        };
        try {
            await EditUserQuery({ data: params, id: userData?.user.id }).unwrap()
            addToast({
                title: "تم تعديل المستخدم بنجاح",
                description: "تم تعديل المستخدم بنجاح",
                color: "success",
            })
            onClose()
            setId(null)
        } catch (error) {
            const err = error as { data?: { message?: string } } | undefined;
            addToast({
                title: "لم يتم تعديل المستخدم",
                description: err?.data?.message || "حدث خطأ غير متوقع",
                color: "danger",
            })
        }
    };

    useEffect(() => {
        if (!isOpen || errorShown) return;
        if (isError) {
            let message = "حدث خطأ غير متوقع";
            if ("data" in error && typeof error.data === "object") {
                message =
                    (error.data as { message?: string })?.message ||
                    "حدث خطأ أثناء الاتصال بالخادم";
            }
            addToast({
                title: "حدث خطأ",
                description: message,
                color: "danger",
            });
            setErrorShown(true);
        }
    }, [isError, isOpen]);

    useEffect(() => {
        if (!isOpen) setErrorShown(false);
    }, [isOpen]);

    if (isFetching) {
        return (
            <div className="flex absolute top-0 justify-center items-center h-screen w-full left-0 bg-black/40">
                <Spinner variant="dots" />
            </div>
        );
    }

    if (isError) {
        return null;
    }

    return (
        <Modal isOpen={isOpen} size="lg" onClose={onClose} >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">تعديل مستخدم </ModalHeader>
                        <Form onSubmit={onSubmit}>
                            <ModalBody className='w-full'>
                                <Input
                                    name="fullName"
                                    size="md"
                                    placeholder="اسم المستخدم"
                                    value={formValues.fullName}
                                    onChange={(e) => handleChange("fullName", e.target.value)}
                                    isRequired
                                    variant="bordered"
                                />
                                <Input
                                    name="email"
                                    size="md"
                                    placeholder="الايميل"
                                    value={formValues.email}
                                    onChange={(e) => handleChange("email", e.target.value)}
                                    isRequired
                                    variant="bordered"
                                />
                                <Input
                                    name="phone"
                                    size="md"
                                    placeholder="الهاتف"
                                    value={formValues.phone}
                                    onChange={(e) => handleChange("phone", e.target.value)}
                                    isRequired
                                    variant="bordered"
                                />
                                {userId !== 3 && (
                                    <Select
                                        isRequired={userId !== 1}
                                        onClick={refetchHospitals}
                                        name="hospitalId"
                                        variant="bordered"
                                        label="المستشفي"
                                        selectedKeys={formValues.hospitalId ? [`${formValues.hospitalId}`] : []}
                                        onChange={(e) => handleChange("hospitalId", e.target.value)}
                                    >
                                        {Hospitals?.hospitals?.map((hospital: { id: number; name: string }) => (
                                            <SelectItem key={hospital.id}>{hospital.name}</SelectItem>
                                        ))}
                                    </Select>
                                )}
                                <Input
                                    name="position"
                                    size="md"
                                    placeholder="المسمي الوظيفي"
                                    value={formValues.position}
                                    onChange={(e) => handleChange("position", e.target.value)}
                                    isRequired
                                    variant="bordered"
                                />
                                <Input
                                    name="address"
                                    size="md"
                                    placeholder="العنوان"
                                    value={formValues.address}
                                    onChange={(e) => handleChange("address", e.target.value)}
                                    isRequired
                                    variant="bordered"
                                />

                                <Select
                                    name="gender"
                                    label="النوع"
                                    variant="bordered"
                                    selectedKeys={[formValues.gender]}
                                    onChange={(e) => handleChange("gender", e.target.value)}
                                >
                                    <SelectItem key="MALE">MALE</SelectItem>
                                    <SelectItem key="FEMALE">FEMALE</SelectItem>
                                </Select>
                                <Select
                                    onClick={refetch}
                                    name="roleId"
                                    variant="bordered"
                                    label="الصلاحيات"
                                    selectedKeys={formValues.roleId ? [`${formValues.roleId}`] : []}
                                    onChange={(e) => handleChange("roleId", e.target.value)}
                                >
                                    {Permissions?.roles?.map((perm: { id: number; name: string }) => (
                                        <SelectItem key={perm.id}>{perm.name}</SelectItem>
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

export default EditUser