import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useMediaQuery } from "react-responsive";
import { setTheme } from "@ui/store/actions";

// While automatic theme is on, follow the OS theme. This doesn't save
// anything: the settings dialog saves the user's choice, and an autoTheme
// from a link only applies to the current visit.
export function useAutoTheme() {
    const isAutoDark = useMediaQuery({ query: "(prefers-color-scheme: dark)" });
    const dispatch: any = useDispatch();
    const autoTheme = useSelector((store: any) => store.autoTheme);

    useEffect(() => {
        if (autoTheme) {
            dispatch(setTheme(isAutoDark ? "dark" : "light"));
        }
    }, [isAutoDark, autoTheme, dispatch]);
}
