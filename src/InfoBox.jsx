import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

const InfoBox = ({info}) => {
    const INIT_URL = "https://images.unsplash.com/photo-1545134969-8debd725b007?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZHVzdHl8ZW58MHx8MHx8fDA%3D";
    
    return (
        <div className='text-2xl mt-5'>
            <div className='flex justify-center'>
                <Card sx={{ maxWidth: 345 }}>
                <CardMedia sx={{ height: 140 }} image={INIT_URL} title="green iguana" />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div"> {info.city} </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <p>Temperature = {info.temp}&deg;C </p>
                        <p>Humidity = {info.humidity} </p>
                        <p>Min Temp = {info.tempMin}&deg;C  </p>
                        <p>Max Temp = {info.tempMax}&deg;C  </p>
                        <p>The weather can be desrcibed as {info.weather} and feels like {info.feelsLike}&deg;C </p>
                    </Typography>
                </CardContent>
                </Card>
            </div>
        </div>
    )
}

export default InfoBox;