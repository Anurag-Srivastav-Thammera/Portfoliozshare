// @ts-nocheck
"use client"
import { useMemo } from "react"
import {
    Cloud,
    renderSimpleIcon,
    SimpleIcon,
    ICloud,
} from "react-icon-cloud"

export const cloudProps: Omit<ICloud, "children"> = {
    containerProps: {
        style: {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            height: "100%",
            minHeight: "400px",
            paddingTop: 40,
        },
    },
    options: {
        reverse: true,
        depth: 1,
        wheelZoom: false,
        imageScale: 2,
        activeCursor: "default",
        tooltip: "native",
        initial: [0.1, -0.1],
        clickToFront: 500,
        tooltipDelay: 0,
        outlineColour: "#0000",
        maxSpeed: 0.04,
        minSpeed: 0.02,
    },
}

export const renderCustomIcon = (icon: SimpleIcon, theme: string) => {
    const bgHex = theme === "light" ? "#f3f2ef" : "#080510"
    const fallbackHex = theme === "light" ? "#6e6e73" : "#ffffff"
    const minContrastRatio = theme === "dark" ? 2 : 1.2

    return renderSimpleIcon({
        icon,
        bgHex,
        fallbackHex,
        minContrastRatio,
        size: 42,
        aProps: {
            href: undefined,
            target: undefined,
            rel: undefined,
            onClick: (e: any) => e.preventDefault(),
        },
    })
}

export type DynamicCloudProps = {
    icons: SimpleIcon[]
}

export function IconCloud({ icons }: DynamicCloudProps) {
    const theme = "dark"

    const renderedIcons = useMemo(() => {
        if (!icons) return null;

        return icons.map((icon) =>
            renderCustomIcon(icon, theme || "light"),
        )
    }, [icons, theme])

    return (
        <div className="w-full h-full min-h-[400px] flex items-center justify-center overflow-hidden">
            {/* @ts-ignore */}
            <Cloud {...cloudProps}>
                <>{renderedIcons}</>
            </Cloud>
        </div>
    )
}
