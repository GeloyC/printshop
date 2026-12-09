
import { Link, useMatches } from "react-router-dom";

interface RouteHandle {
    breadcrumb?: string;
}

const Breadcrumb = () => {
    const matches = useMatches();

    const breadcrumbs = matches
        .filter((match) => {
            const handle = match.handle as RouteHandle | undefined;
            return handle?.breadcrumb;
        })
        .map((match) => ({
            label: (match.handle as RouteHandle).breadcrumb!,
            path: match.pathname,
        }));

    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm">
                {breadcrumbs.map((item, index) => {
                    const isLast = index === breadcrumbs.length - 1;

                    return (
                        <li
                            key={item.path}
                            className="flex items-center gap-2"
                        >
                            {index > 0 && (
                                <span className="text-sm text-gray-400">{`>`}</span>
                            )}

                            {isLast ? (
                                <span
                                    aria-current="page"
                                    className="text-sm text-[#1D242B]"
                                >
                                    {item.label}
                                </span>
                            ) : (
                                <Link
                                    to={item.path}
                                    className="text-sm text-gray-500 hover:underline"
                                >
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

export default Breadcrumb;
