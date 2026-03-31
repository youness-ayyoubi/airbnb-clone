import { Component, computed, inject, resource } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { firstValueFrom, map } from 'rxjs';
import { ListingService } from '../../services/listing.service';
import { HeadingComponent } from "../../shared/heading/heading.component";
import { CountryService } from '../../services/country.service';
import { AuthService } from '../../services/auth.service';
import { MapComponent } from "../../shared/map/map.component";

@Component({
  selector: 'app-listings',
  imports: [HeadingComponent, MapComponent],
  templateUrl: './listings.component.html',
})
export class ListingsComponent {
  private route = inject(ActivatedRoute)
  private listingService = inject(ListingService)
  private countryService = inject(CountryService)
  private authService = inject(AuthService)

  id = toSignal(
    this.route.paramMap.pipe(map(params => params.get('id')))
  )
  currentUser = this.authService.loadSession()

  listingResource = resource({
    params: () => this.id(),
    loader: async ({ params: id }) => {
      if (!id) {
        return null
      }
      return firstValueFrom(this.listingService.getListingById(id))
    }
  })

  location = computed(()=> {
    const listing = this.listingResource.value()
    if (!listing) return null
    return this.countryService.findByCode(listing.locationValue)

  })

}
