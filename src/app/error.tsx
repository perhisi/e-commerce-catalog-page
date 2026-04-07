"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
    return (
        <div className="p-8 text-center">
            <h1 className="text-2xl font-bold">Something went wrong 😢</h1>
            <p className="text-red-500 mt-2">{error.message}</p>

            <button
                onClick={() => reset()}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
            >
                Try again
            </button>
        </div>
    );
}