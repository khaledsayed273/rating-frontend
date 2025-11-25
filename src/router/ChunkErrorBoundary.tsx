export default function ChunkErrorBoundary() {
    return (
        <div className="flex flex-col items-center justify-center h-screen text-center p-6">
            <h2 className="text-xl font-bold  mb-5">
                حدث خطأ أثناء تحميل الصفحة ⚠️
            </h2>
            <button
                onClick={() => window.location.replace("/")}
                className="bg-blue-600 text-sm text-white px-4 py-2 rounded-md"
            >
                الذهاب للصفحة الرئيسية
            </button>
        </div>
    );
}