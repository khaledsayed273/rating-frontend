import { Select, SelectItem } from '@heroui/select';
import { useState } from 'react';
import { useGetProfileQuery } from '../../store/API';

interface Competency {
    id?: number;
    name?: string;
    behaviors: Behavior[];
}

interface Behavior {
    id?: number;
    title: string;
    score: number | null;
    scores?: boolean;
    result?: number | { score: number | null, value: number | null } | null;
    note: string;
}

function Profile() {
    const [year, setYear] = useState(new Date().getFullYear().toString())
    const { data } = useGetProfileQuery(year)
    const user = data?.user

    const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setYear(e.target.value)
    }

    return (
        <>
            <div className="p-5 border bg-white dark:bg-darkColor border-gray-200 rounded-2xl dark:border-gray-800 mb-5">
                <div className='flex justify-between items-center border-b-2 border-gray-200 dark:border-gray-800 pb-7'>
                    <h3 >بيانات المستخدم</h3>
                </div>

                <div className="mt-7">
                    <div className="space-y-6 text-xs md:text-sm">
                        <div className="grid sm:grid-cols-2 gap-10">
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">الاسم بالكامل</span>
                                {user?.fullName || "-"}
                            </h4>
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">البريد الالكتروني</span>
                                {user?.email || "-"}
                            </h4>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-10">
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">المنصب</span>
                                {user?.position || "-"}
                            </h4>
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">النوع</span>
                                {user?.gender || "-"}
                            </h4>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-10">
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">الهاتف</span>
                                {user?.phone || "-"}
                            </h4>
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">المستشفي</span>
                                {user?.hospital?.name || "-"}
                            </h4>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-10">
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">العنوان</span>
                                {user?.address || "-"}
                            </h4>
                            <h4 className="flex flex-col gap-2">
                                <span className="text-gray-500 dark:text-gray-400">الصلاحية</span>
                                {user?.role?.name || "-"}
                            </h4>
                        </div>
                    </div>
                </div>

            </div>
            {user?.comptancies?.length > 0 && (
                <div className="p-5 border bg-white dark:bg-darkColor border-gray-200 rounded-2xl dark:border-gray-800 mb-5">
                    <div className='flex justify-between items-center pb-3'>
                        <h3>الجدارات</h3>
                        <Select className='w-40' defaultSelectedKeys={[year]} onChange={handleYearChange} name="year" variant="bordered" size="sm" label="السنة">
                            <SelectItem key={"2020"}>2020</SelectItem>
                            <SelectItem key={"2021"}>2021</SelectItem>
                            <SelectItem key={"2022"}>2022</SelectItem>
                            <SelectItem key={"2023"}>2023</SelectItem>
                            <SelectItem key={"2024"}>2024</SelectItem>
                            <SelectItem key={"2025"}>2025</SelectItem>
                            <SelectItem key={"2026"}>2026</SelectItem>
                            <SelectItem key={"2027"}>2027</SelectItem>
                            <SelectItem key={"2028"}>2028</SelectItem>
                            <SelectItem key={"2029"}>2029</SelectItem>
                            <SelectItem key={"2030"}>2030</SelectItem>
                        </Select>
                    </div>

                    <div className="mt-7">
                        {user?.comptancies?.map((competency: Competency) => (
                            <div key={competency?.id} className="p-5 border bg-white dark:bg-darkColor border-gray-200 rounded-2xl dark:border-gray-800 mb-5">
                                <div className='flex justify-between items-center border-b-2 border-gray-200 dark:border-gray-800 pb-7'>
                                    <h3>{competency?.name}</h3>
                                </div>
                                <div className="mt-7 overflow-auto ">
                                    <div className="min-w-[650px]">
                                        <div className="grid grid-cols-6 gap-10 mb-5">
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400 text-nowrap">السلوك</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400 text-nowrap">الدرجة النهائية</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400">الدرجة</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400">القيمة</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400 text-nowrap">متعدد الدرجات</span>
                                            </h4>
                                            <h4 className="flex">
                                                <span className="text-gray-500 dark:text-gray-400">الملاحظة</span>
                                            </h4>
                                        </div>
                                        <div className="space-y-6 text-xs md:text-sm mb-5">
                                            {competency?.behaviors.map((behavior: Behavior) => (
                                                <div key={behavior.id} className="grid items-center grid-cols-6 gap-10">
                                                    <h4 >
                                                        {behavior?.title || "-"}
                                                    </h4>
                                                    <h4 >
                                                        {behavior?.score || "-"}
                                                    </h4>
                                                    <h4 >
                                                        {typeof behavior?.result === "object"
                                                            ? behavior.result?.score ?? "غير مفعل"
                                                            : behavior?.result ?? "غير مفعل"}
                                                    </h4>
                                                    <h4 >
                                                        {typeof behavior?.result === "object"
                                                            ? behavior.result?.value ?? "غير مفعل"
                                                            : behavior?.result ?? "غير مفعل"}
                                                    </h4>
                                                    <h4 >
                                                        {behavior?.scores ? "نعم" : "لا"}
                                                    </h4>
                                                    <h4 >
                                                        {behavior?.note || "-"}
                                                    </h4>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </>
    )
}

export default Profile
