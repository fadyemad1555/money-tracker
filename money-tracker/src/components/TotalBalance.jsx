import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card"

export default function TotalBalance({accounts}){

    const total = accounts.reduce((accumulator, currentValue) => accumulator + currentValue.balance, 0);
    const formattedTotal = total.toLocaleString('en-EG', { style: 'currency', currency: 'EGP' });
    return (
        <>
            <Card className="bg-indigo-700 text-white">
                <CardHeader>
                    <CardTitle>Total Balance</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold">{formattedTotal}</p>
                </CardContent>
            </Card>

        </>
    )
}

