import { Injectable } from "@angular/core";
import { BehaviorSubject} from "rxjs";

@Injectable({
  providedIn: 'root'
})

export class SplashService {

  private isSplashLoading$ = new BehaviorSubject<boolean>(true);

  constructor () {
  }

  showSplash() {
    this.isSplashLoading$.next(true);
  }

  hideSplash() {
    this.isSplashLoading$.next(false);
  }

  getSplashVisibility() {
    return this.isSplashLoading$.asObservable();
  }

}
