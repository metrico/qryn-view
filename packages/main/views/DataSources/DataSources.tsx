import { ThemeProvider } from "@emotion/react";
import { PageContainer } from "./styles";
import { Route, Routes } from "react-router-dom";
import { DataSource } from "./DataSource";
import { List } from "./views/List";
import { DataSourcesFiller } from "./components/DataSourcesFiller";
import useTheme from "@ui/theme/useTheme";
import { useAutoTheme } from "@ui/helpers/useAutoTheme";
import { useWebVitals } from "@ui/plugins/WebVitals/useWebVitals";

export default function DataSources() {
    const theme = useTheme();

    useWebVitals({ page: "DataSources" });

    useAutoTheme();

    return (
        <ThemeProvider theme={theme}>
            <PageContainer>
                <div className="cont">
                    <List />
                    <div style={{ display: "flex", flex: 1 }}>
                        <div
                            style={{
                                height: "40px",
                            }}
                        >
                            <DataSourcesFiller />
                        </div>
                    </div>
                </div>
            </PageContainer>
            <Routes>
                <Route path=":id" element={<DataSource />} />
            </Routes>
        </ThemeProvider>
    );
}
