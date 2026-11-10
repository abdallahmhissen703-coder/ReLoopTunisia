package com.reloop.tunisia.service;

import com.reloop.tunisia.model.Reservation;
import com.reloop.tunisia.repository.ReservationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReservationService {

    private final ReservationRepository reservationRepository;

    public ReservationService(ReservationRepository reservationRepository) {
        this.reservationRepository = reservationRepository;
    }

    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    public Optional<Reservation> getReservationById(Long id) {
        return reservationRepository.findById(id);
    }

    public Reservation createReservation(Reservation reservation) {
        return reservationRepository.save(reservation);
    }

    public Reservation updateReservation(
            Long id, Reservation updatedReservation) {
        return reservationRepository.findById(id).map(reservation -> {
            reservation.setReservationDate(
                    updatedReservation.getReservationDate());
            reservation.setStatus(updatedReservation.getStatus());
            reservation.setUser(updatedReservation.getUser());
            reservation.setListing(updatedReservation.getListing());

            return reservationRepository.save(reservation);
        }).orElseThrow(() -> new RuntimeException("Reservation not found"));
    }

    public void deleteReservation(Long id) {
        reservationRepository.deleteById(id);
    }

    public List<Reservation> findReservationsByUserId(Long userId) {
        return reservationRepository.findReservationsByUserId(userId);
    }
}