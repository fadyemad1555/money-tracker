import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function TotalBalance({accounts}){

    const total = accounts.reduce((accumulator, currentValue) => accumulator + currentValue.balance, 0);

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Total Balance</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>{total}</p>
                </CardContent>
            </Card>

        </>
    )
}

