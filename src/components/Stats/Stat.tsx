

export const Stat = ({ title, value }: {
    title: string;
    value: number | string;
}) => {

    return <div className="flex flex-col items-center">
        <div className="text-white text-xl sm:text-2xl md:text-3xl font-bold">{value}</div>
        <div className="text-indigo-200 text-sm sm:text-base text-center">{title}</div>
    </div>
}