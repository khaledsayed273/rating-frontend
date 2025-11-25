/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal, ModalBody, ModalContent, ModalHeader, useDisclosure } from '@heroui/modal'
import { Button } from '@heroui/button'
import { lazy, Suspense, useState } from 'react'
import { Spinner } from '@heroui/spinner';
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@heroui/table';
import { Tooltip } from '@heroui/tooltip';
import EditIcon from '../../../../../icons/EditIcon';
import DeleteIcon from '../../../../../icons/DeleteIcon';
import { useGetScoresByBehaviorIdQuery } from '../../../../../store/API';
import Loader from '../../../../../router/Loader';
const AddScore = lazy(() => import('./AddScore'))
const EditScore = lazy(() => import('./EditScore'))
const DeleteScore = lazy(() => import('./DeleteScore'))

type EditBehaviorProps = {
    isOpen: boolean;
    onClose: () => void;
    behaviorId: number | null;
}

function Scores({ isOpen, onClose, behaviorId }: EditBehaviorProps) {

    const [scoreId, setScoreId] = useState<number | null>(null)
    const { isOpen: isOpenAdd, onOpen: onOpenAdd, onClose: onCloseAdd } = useDisclosure();
    const { isOpen: isOpenEdit, onOpen: onOpenEdit, onClose: onCloseEdit } = useDisclosure();
    const { isOpen: isOpenDelete, onOpen: onOpenDelete, onClose: onCloseDelete } = useDisclosure();

    const { data, isLoading } = useGetScoresByBehaviorIdQuery(behaviorId, {
        skip: behaviorId === null
    })

    if (isLoading) {
        return (
            <div className="flex absolute top-0 justify-center items-center h-screen w-full left-0 bg-black/40">
                <Spinner variant="dots" />
            </div>
        );
    }

    const onOpenEditScore = (id: number) => {
        setScoreId(id)
        onOpenEdit()
    }
    const onOpenDeleteScore = (id: number) => {
        setScoreId(id)
        onOpenDelete()
    }

    return (
        <>
            <Modal className='h-[500px]' isOpen={isOpen} size="5xl" onClose={onClose} >
                <ModalContent>
                    <ModalHeader className="flex flex-col gap-1">
                        <span> توزيع الدرجات</span>
                        <div className='flex justify-between items-center mt-4'>
                            <span className=' text-sm'>عدد الدرجات {data?.scores?.length}</span>
                            <Button onPress={onOpenAdd} size='sm' color="primary" endContent={
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                            } variant="solid">
                                اضاقة درجة
                            </Button>
                        </div>
                    </ModalHeader>
                    <ModalBody>
                        <Table
                            aria-label="User details"
                            className="pt-0 pb-5"
                            classNames={{
                                wrapper: "p-0",
                                th: "p-3 bg-gray-100 dark:bg-darkColor",
                                td: "p-3 dark:bg-darkColor/60",
                            }}
                        >
                            <TableHeader>
                                <TableColumn className="font-bold">#</TableColumn>
                                <TableColumn>القيمة الصغري</TableColumn>
                                <TableColumn>القيمة الكبري</TableColumn>
                                <TableColumn>الدرجة</TableColumn>
                                <TableColumn className="font-bold text-center">الاوامر</TableColumn>
                            </TableHeader>
                            <TableBody>
                                {data?.scores?.map((item: any, index: number) => (
                                    <TableRow key={index}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>{item.min}</TableCell>
                                        <TableCell>{item.max}</TableCell>
                                        <TableCell>{item.score}</TableCell>
                                        <TableCell>
                                            <div className="flex justify-center items-center gap-3">
                                                <Tooltip content="تعديل">
                                                    <span
                                                        onClick={() => onOpenEditScore(item.id)}
                                                        className="text-lg text-default-400 cursor-pointer active:opacity-50"
                                                    >
                                                        <EditIcon />
                                                    </span>
                                                </Tooltip>
                                                <Tooltip color="danger" content="حذف">
                                                    <span
                                                        onClick={() => onOpenDeleteScore(item.id)}
                                                        className="text-lg text-danger cursor-pointer active:opacity-50"
                                                    >
                                                        <DeleteIcon />
                                                    </span>
                                                </Tooltip>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ModalBody>
                </ModalContent>
            </Modal>
            {isOpenAdd && behaviorId !== null && (
                <Suspense fallback={<Loader />}>
                    <AddScore
                        behaviorId={behaviorId}
                        isOpen={isOpenAdd}
                        onClose={onCloseAdd}
                    />
                </Suspense>
            )}
            {isOpenEdit && behaviorId !== null && (
                <Suspense fallback={<Loader />}>
                    <EditScore
                        behaviorId={behaviorId}
                        scoreId={scoreId}
                        isOpen={isOpenEdit}
                        onClose={onCloseEdit}
                    />
                </Suspense>
            )}
            {isOpenDelete && scoreId !== null && (
                <Suspense fallback={<Loader />}>
                    <DeleteScore
                        scoreId={scoreId}
                        isOpen={isOpenDelete}
                        onClose={onCloseDelete}
                    />
                </Suspense>
            )}
        </>
    )
}

export default Scores