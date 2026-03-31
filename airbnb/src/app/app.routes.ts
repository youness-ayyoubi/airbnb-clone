import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ReservationsComponent } from './pages/reservations/reservations.component';
import { TripsComponent } from './pages/trips/trips.component';
import { ListingsComponent } from './pages/listings/listings.component';

export const routes: Routes = [

    {
        path: "",
        component: HomeComponent
    },
    {
        path: "reservations",
        component: ReservationsComponent
    },
    {
        path: "trips",
        component: TripsComponent
    },
    {
        path: "listings/:id",
        component: ListingsComponent
    }
];
