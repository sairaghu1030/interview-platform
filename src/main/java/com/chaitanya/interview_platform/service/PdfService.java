package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.itextpdf.text.Document;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class PdfService {

    public byte[] generateInterviewReportPdf(
            CandidateResponse response
    ) {

        try {

            Document document = new Document();

            ByteArrayOutputStream outputStream =
                    new ByteArrayOutputStream();

            PdfWriter.getInstance(
                    document,
                    outputStream
            );

            document.open();

            String generatedDate =
                    LocalDateTime.now()
                            .format(
                                    DateTimeFormatter.ofPattern(
                                            "dd-MMM-yyyy HH:mm"
                                    )
                            );

            String rating;

            int score = response.getScore();

            if (score >= 9) {
                rating = "EXCELLENT";
            } else if (score >= 7) {
                rating = "GOOD";
            } else if (score >= 5) {
                rating = "AVERAGE";
            } else {
                rating = "NEEDS IMPROVEMENT";
            }

            document.add(
                    new Paragraph(
                            "=================================================="
                    )
            );

            document.add(
                    new Paragraph(
                            "        AI INTERVIEW ASSESSMENT REPORT"
                    )
            );

            document.add(
                    new Paragraph(
                            "=================================================="
                    )
            );

            document.add(
                    new Paragraph(" ")
            );

            document.add(
                    new Paragraph(
                            "Report ID : REP-" +
                                    response.getId()
                    )
            );

            document.add(
                    new Paragraph(
                            "Generated On : " +
                                    generatedDate
                    )
            );

            document.add(
                    new Paragraph(" ")
            );

            document.add(
                    new Paragraph(
                            "CANDIDATE DETAILS"
                    )
            );

            document.add(
                    new Paragraph(
                            "--------------------------------------------------"
                    )
            );

            document.add(
                    new Paragraph(
                            "Candidate Name : "
                                    + response.getCandidateName()
                    )
            );

            document.add(
                    new Paragraph(
                            "Score : "
                                    + response.getScore()
                                    + "/10"
                    )
            );

            document.add(
                    new Paragraph(
                            "Performance Rating : "
                                    + rating
                    )
            );

            document.add(
                    new Paragraph(" ")
            );

            document.add(
                    new Paragraph(
                            "FEEDBACK"
                    )
            );

            document.add(
                    new Paragraph(
                            "--------------------------------------------------"
                    )
            );

            document.add(
                    new Paragraph(
                            response.getFeedback()
                    )
            );

            document.add(
                    new Paragraph(" ")
            );

            document.add(
                    new Paragraph(
                            "AI ASSESSMENT"
                    )
            );

            document.add(
                    new Paragraph(
                            "--------------------------------------------------"
                    )
            );

            document.add(
                    new Paragraph(
                            response.getReport()
                    )
            );

            document.add(
                    new Paragraph(" ")
            );

            document.add(
                    new Paragraph(
                            "=================================================="
                    )
            );

            document.add(
                    new Paragraph(
                            "Generated by AI-Powered Interview Assessment Platform"
                    )
            );

            document.close();

            return outputStream.toByteArray();

        } catch (Exception e) {

            throw new RuntimeException(
                    "Error generating PDF",
                    e
            );
        }
    }
}