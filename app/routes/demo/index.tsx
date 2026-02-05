import { useCallback, useState } from "react"
import { LoaderFunction, useLoaderData } from "remix"
import Button from "~/components/Button"
import { useDemo } from "./hook"


export const loader: LoaderFunction = async () => {
    const { getDataProducts } = useDemo()
    const res = await getDataProducts()
    return res;
}

const Demo = (): JSX.Element => {
    const { testClick } = useDemo()
    const data = useLoaderData()
    console.log(data)
    const [token, setToken] = useState<string | null>(null)
    const [tokenError, setTokenError] = useState<string | null>(null)

    const handleTokenClick = useCallback(async () => {
        setToken(null)
        setTokenError(null)
        try {
            const { requestMessagingToken } = await import("~/config/firebase.client")
            const currentToken = await requestMessagingToken()
            if (!currentToken) {
                setTokenError("No token returned. Check permission or support.")
                return
            }
            setToken(currentToken)
        } catch (error) {
            if (error instanceof Error) {
                setTokenError(error.message)
            } else {
                setTokenError("Unexpected error while getting token.")
            }
        }
    }, [])
    return (
        <div>
            <div> Esta es la pagina de demo</div>
            <Button onClick={testClick}>test</Button>
            <div>
                <Button onClick={handleTokenClick}>Solicitar token FCM</Button>
                {tokenError ? <div>{tokenError}</div> : null}
                {token ? <pre>{token}</pre> : null}
            </div>
        </div>
    )
}

export default Demo