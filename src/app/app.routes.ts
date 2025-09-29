import { RouterModule, Routes } from '@angular/router';
import { AcitivateAccountComponent } from './acitivate-account/acitivate-account.component';
import { ActivityTrackerComponent } from './activity-tracker/activity-tracker.component';
import { AddNewProgramComponent } from './add-new-program/add-new-program.component';
import { AllProgramsComponent } from './all-programs/all-programs.component';
import { ContactConsultantComponent } from './contact-consultant/contact-consultant.component';
import { HomeComponent } from './home/home.component';
import { InboxComponent } from './inbox/inbox.component';
import { LoginComponent } from './login/login.component';
import { MyProgramsComponent } from './my-programs/my-programs.component';
import { ProgramCardComponent } from './program-card/program-card.component';
import { PurchasedProgramsComponent } from './purchased-programs/purchased-programs.component';
import { SignupComponent } from './signup/signup.component';
import { SubscriptionComponent } from './subscription/subscription.component';
import { UpdateProfilComponent } from './update-profil/update-profil.component';
import { WelcomeComponent } from './welcome/welcome.component';

export const routes: Routes = [
    { path: '', component: WelcomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'signup', component: SignupComponent },
    { path: 'activate', component: AcitivateAccountComponent},
    {
      path: 'home',
      component: HomeComponent,
      children: [
        {
          path: 'update',
          component: UpdateProfilComponent
        },
        {
          path: 'inbox',
          component: InboxComponent
        },
        {
          path: 'programs',
          children: [
            {
              path: 'all-programs',
              component: AllProgramsComponent
            },
            {
              path: 'my-programs',
              component: MyProgramsComponent
            },
            {
              path: 'purchased-programs',
              component: PurchasedProgramsComponent
            },
            {
              path: 'add-new-program',
              component: AddNewProgramComponent
            },
            { 
              path: 'contact-consultant', 
              component: ContactConsultantComponent 
            },
            {
              path: 'subscribe',
              component: SubscriptionComponent
            },
            {
              path: 'activity-tracker',
              component: ActivityTrackerComponent
            }
          ]
        }
      ]
    }
  ];
  
