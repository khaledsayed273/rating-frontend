import { Spinner } from "@heroui/spinner";

const Loader = () => (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <Spinner variant="dots" size="lg" />
    </div>
);

export default Loader;
