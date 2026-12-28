import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card"

export default function AccountCard({account}){
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>{account.name}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold">{account.balance.toLocaleString('en-EG', { style: 'currency', currency: 'EGP' })}</p>
                </CardContent>
            </Card>

        </>
    )
}

